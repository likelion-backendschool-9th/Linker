import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';

import { ApiError } from '@/lib/api/api-error';
import { apiFetch } from '@/lib/api/api-fetch';
import { todayKst } from '@/lib/format/time';
import { resetOverlayHistory } from '@/lib/navigation/use-overlay';
import { useToastStore } from '@/stores/toast-store';
import { renderWithProviders } from '@/test/render-with-providers';

import type { ApplicantRow, RecruitDetail as Detail } from '../../_lib/detail-queries';
import { recruitSummary } from '../../_lib/recruit-summary';
import { RecruitDetail } from './RecruitDetail';

vi.mock('@/lib/api/api-fetch', () => ({ apiFetch: vi.fn() }));
const fetchMock = vi.mocked(apiFetch);

const author = { id: 1, login: 'linker', name: '김링커', avatarUrl: '/mock/avatar.png' };
const base: Detail = {
  id: 1,
  title: 'Linker 해커톤팀 백엔드/디자이너 모집',
  author,
  authorCard: { ...author, bio: '끝까지 만드는 걸 좋아해요.' },
  format: 'ONLINE',
  region: null,
  goal: 'HACKATHON',
  deadline: '2099-12-31',
  status: 'OPEN',
  techTags: ['Next.js', 'Spring Boot'],
  roles: [
    { id: 11, role: 'BACKEND', name: '백엔드', headcount: 2, filled: 1, remaining: 1 },
    { id: 12, role: 'DESIGN', name: '디자이너', headcount: 1, filled: 1, remaining: 0 },
  ],
  createdAt: '2026-10-29T00:00:00Z',
  intro: '2주 뒤 데모데이를 목표로 해요.',
  duration: '2주',
  teamName: 'Linker',
  teamMembers: [{ ...author, teamRole: 'OWNER', isAuthor: true }],
  isAuthor: false,
  isTeamMember: false,
  myApplication: null,
  applicantCount: 1,
};

const applicant: ApplicantRow = {
  id: 9,
  applicant: { id: 7, login: 'taeyang', name: '정태양', avatarUrl: '/mock/avatar.png' },
  roleId: 11,
  roleName: '백엔드',
  status: 'PENDING',
  appliedAt: '2026-10-30T00:00:00Z',
  daysLeft: 12,
};

type Handlers = { accept?: () => unknown; apply?: () => unknown; githubInvite?: () => unknown };

function serve(detail: Detail, accept?: () => unknown, more: Omit<Handlers, 'accept'> = {}) {
  fetchMock.mockImplementation(async (url, init) => {
    if (url === '/api/v1/public/recruits/1') return detail;
    if (url.endsWith('/applications') && init?.method === 'POST')
      return more.apply ? more.apply() : { id: 99, status: 'PENDING' };
    if (url.endsWith('/applications')) return { items: [applicant] };
    if (url.endsWith('/accept')) return accept?.();
    if (url.endsWith('/github-invitation')) return more.githubInvite?.();
    return { id: 99, status: 'PENDING' };
  });
}

const toastMessages = () => useToastStore.getState().toasts.map((item) => item.message);

beforeEach(() => {
  fetchMock.mockReset();
  useToastStore.setState({ toasts: [] });
});

async function openDrawerAndInvite() {
  const user = userEvent.setup();
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'linker' },
  });
  await user.click(await screen.findByRole('button', { name: '지원자 1명 보기' }));
  const drawer = await screen.findByRole('dialog', { name: '지원자' });
  await user.click(within(drawer).getByRole('radio', { name: '정태양 선택' }));
  await user.click(within(drawer).getByRole('button', { name: '수락하기' }));
}

it('shows the post to guests and sends "지원하기" to the login prompt', async () => {
  serve(base);
  const user = userEvent.setup();
  const onUrlUpdate = vi.fn();
  const { container } = renderWithProviders(<RecruitDetail recruitId="1" />, { onUrlUpdate });
  expect(await screen.findByRole('heading', { name: base.title })).toBeVisible();
  // "2명 모집 완료" is its own blue span (Figma 93:335); the line still reads as one sentence
  expect(screen.getByText('2명 모집 완료').parentElement).toHaveTextContent(
    '전체 3명 중 2명 모집 완료',
  );
  expect(screen.getByText('1/2')).toBeVisible();
  expect(screen.getByText('모집 중')).toBeVisible();
  expect(screen.getByText('1/1')).toBeVisible();
  expect(screen.getByText('마감')).toBeVisible();
  expect(screen.getByRole('link', { name: '김링커 프로필 보기' })).toBeVisible();
  expect(screen.getByText('작성자')).toBeVisible();
  expect(await axe(container)).toHaveNoViolations();

  await user.click(screen.getByRole('button', { name: '지원하기' }));
  await waitFor(() =>
    expect(onUrlUpdate).toHaveBeenLastCalledWith(
      expect.objectContaining({ queryString: expect.stringContaining('overlay=login') }),
    ),
  );
});

it('lets a developer apply with one open role', async () => {
  serve(base);
  const user = userEvent.setup();
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'developer' },
  });
  await user.click(await screen.findByRole('button', { name: '지원하기' }));
  const dialog = await screen.findByRole('dialog', { name: /지원하기/ });
  // Only one role is open, so it's already chosen; the full one is disabled
  expect(within(dialog).getByRole('radio', { name: /백엔드/ })).toBeChecked();
  expect(within(dialog).getByRole('radio', { name: /디자이너/ })).toBeDisabled();
  expect(within(dialog).queryByLabelText(/하고 싶은 말/)).not.toBeInTheDocument();
  expect(within(dialog).queryByRole('button', { name: '취소' })).not.toBeInTheDocument();
  await user.click(within(dialog).getByRole('button', { name: '지원하기' }));
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/user/recruits/1/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roleId: 11 }),
    }),
  );
});

it('swaps the CTA for "지원 취소 하기" once applied, and confirms in the login-prompt layout', async () => {
  serve({ ...base, myApplication: { id: 4, status: 'PENDING', roleId: 11, teamChatRoomId: null } });
  const user = userEvent.setup();
  const { unmount } = renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'developer' },
  });
  await user.click(await screen.findByRole('button', { name: '지원 취소 하기' }));
  expect(screen.queryByRole('button', { name: '지원하기' })).not.toBeInTheDocument();
  const dialog = await screen.findByRole('alertdialog', { name: '지원 취소' });
  expect(dialog).toHaveAccessibleDescription(
    '지원 취소한 게시물에 다시 지원을 하실 수 있습니다. 지원 취소 하시겠습니까?',
  );
  expect(within(dialog).getByRole('button', { name: '지원 유지' })).toBeVisible();
  await user.click(within(dialog).getByRole('button', { name: '취소하기' }));
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/user/me/applications/4', { method: 'DELETE' }),
  );
  unmount();

  serve(base);
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'recruiter', login: 'recruiter' },
  });
  expect(await screen.findByRole('heading', { name: base.title })).toBeVisible();
  expect(screen.queryByRole('button', { name: '지원하기' })).not.toBeInTheDocument();
});

it('says why a cancel failed: retry stays open on 5xx, NOT_PENDING closes and refreshes', async () => {
  const applied: Detail = {
    ...base,
    myApplication: { id: 4, status: 'PENDING', roleId: 11, teamChatRoomId: null },
  };
  let cancel = (): unknown => {
    throw new ApiError(500, { code: 'INTERNAL_ERROR', message: '잠시 후 다시 시도해 주세요' });
  };
  fetchMock.mockImplementation(async (url, init) => {
    if (url === '/api/v1/public/recruits/1') return applied;
    if (url === '/api/v1/user/me/applications/4' && init?.method === 'DELETE') return cancel();
    return undefined;
  });
  // Opened from the URL, so closing replaces the param (jsdom's history.back() can't reach nuqs)
  resetOverlayHistory();
  const user = userEvent.setup();
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'developer' },
    searchParams: '?overlay=application-cancel&oid=4',
  });
  const dialog = await screen.findByRole('alertdialog', { name: '지원 취소' });
  await user.click(within(dialog).getByRole('button', { name: '취소하기' }));
  await waitFor(() =>
    expect(useToastStore.getState().toasts.at(-1)).toMatchObject({
      message: '지원을 취소하지 못했어요. 잠시 후 다시 시도해 주세요.',
      tone: 'error',
    }),
  );
  expect(dialog).toBeInTheDocument();

  // Accepted meanwhile: an info toast, the confirm closes and the post is fetched again
  const detailCalls = () =>
    fetchMock.mock.calls.filter(([url]) => url === '/api/v1/public/recruits/1').length;
  const before = detailCalls();
  cancel = () => {
    throw new ApiError(409, { code: 'NOT_PENDING', message: '검토 중인 지원만 취소할 수 있어요' });
  };
  await user.click(within(dialog).getByRole('button', { name: '취소하기' }));
  await waitFor(() =>
    expect(screen.queryByRole('alertdialog', { name: '지원 취소' })).not.toBeInTheDocument(),
  );
  expect(useToastStore.getState().toasts.at(-1)).toMatchObject({
    message: '검토 중인 지원만 취소할 수 있어요',
    tone: 'info',
  });
  await waitFor(() => expect(detailCalls()).toBeGreaterThan(before));
});

it('shows no bottom CTA to someone already on the team (not the author)', async () => {
  serve({
    ...base,
    isTeamMember: true,
    myApplication: { id: 4, status: 'PENDING', roleId: 11, teamChatRoomId: null },
  });
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'developer' },
  });
  expect(await screen.findByRole('heading', { name: base.title })).toBeVisible();
  expect(screen.queryByRole('button', { name: '지원하기' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '지원 취소 하기' })).not.toBeInTheDocument();
});

it('lets the author open the applicants drawer and hit ROLE_FULL on accept', async () => {
  serve({ ...base, isAuthor: true, applicantCount: 1 }, () => {
    throw new ApiError(409, { code: 'ROLE_FULL', message: '이 역할은 이미 다 찼어요' });
  });
  const user = userEvent.setup();
  const { container } = renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'linker' },
  });
  await user.click(await screen.findByRole('button', { name: '지원자 1명 보기' }));
  const drawer = await screen.findByRole('dialog', { name: '지원자' });
  const card = within(drawer).getByRole('article', { name: '정태양' });
  expect(within(card).getByText(/12일 뒤 만료/)).toBeVisible();
  expect(within(card).getByRole('link', { name: '정태양 프로필 보기' })).toHaveAttribute(
    'href',
    '/user/taeyang',
  );
  expect(await axe(container)).toHaveNoViolations();

  expect(within(card).getByRole('button', { name: '거절' })).toBeVisible();
  await user.click(within(card).getByRole('radio', { name: '정태양 선택' }));
  await user.click(within(drawer).getByRole('button', { name: '수락하기' }));
  expect(await screen.findByRole('dialog', { name: '이 역할은 자리가 다 찼어요' })).toBeVisible();
  expect(screen.getByText('백엔드 2명 → 3명')).toBeVisible();
});

it('shows "해당 역할은 마감됐어요." when the role filled before the apply arrived', async () => {
  serve(base, undefined, {
    apply: () => {
      throw new ApiError(409, { code: 'ROLE_FULL', message: '해당 역할은 마감됐어요' });
    },
  });
  const user = userEvent.setup();
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'developer' },
  });
  await user.click(await screen.findByRole('button', { name: '지원하기' }));
  const dialog = await screen.findByRole('dialog', { name: /지원하기/ });
  await user.click(within(dialog).getByRole('button', { name: '지원하기' }));
  expect(await within(dialog).findByRole('alert')).toHaveTextContent('해당 역할은 마감됐어요.');
  expect(within(dialog).getByRole('radio', { name: /백엔드/ })).not.toBeChecked();
});

it('shows the reason only when the invite hits a free-team limit', async () => {
  serve({ ...base, isAuthor: true }, () => {
    throw new ApiError(403, {
      code: 'PLAN_LIMIT',
      message: '무료 팀은 멤버 6명까지예요.',
      detail: { reason: 'TEAM_MEMBERS' },
    });
  });
  await openDrawerAndInvite();
  await waitFor(() =>
    expect(toastMessages()).toContain('초대에 실패했어요. 무료 팀은 멤버 6명까지예요.'),
  );
});

it('keeps the team invite when only the GitHub org invite fails', async () => {
  serve(
    { ...base, isAuthor: true },
    () => ({ teamId: 3, chatRoomId: 5, needsGithubInvite: true }),
    {
      githubInvite: () => {
        throw new ApiError(403, {
          code: 'FORBIDDEN',
          message: 'GitHub 조직 오너만 조직에 초대할 수 있어요',
        });
      },
    },
  );
  await openDrawerAndInvite();
  await waitFor(() =>
    expect(toastMessages()).toContain('팀으로 초대했어요. GitHub 조직 초대는 보내지 못했어요.'),
  );
});

it('rejects from the row with a confirm only — no reason field', async () => {
  serve({ ...base, isAuthor: true });
  const user = userEvent.setup();
  renderWithProviders(<RecruitDetail recruitId="1" />, {
    viewer: { role: 'developer', login: 'linker' },
  });
  await user.click(await screen.findByRole('button', { name: '지원자 1명 보기' }));
  const drawer = await screen.findByRole('dialog', { name: '지원자' });
  await user.click(within(drawer).getByRole('button', { name: '거절' }));
  const dialog = await screen.findByRole('alertdialog', { name: '지원을 거절할까요?' });
  expect(within(dialog).queryByRole('textbox')).not.toBeInTheDocument();
  await user.click(within(dialog).getByRole('button', { name: '거절하기' }));
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/user/recruits/1/applications/9/reject', {
      method: 'POST',
    }),
  );
  await waitFor(() => expect(toastMessages()).toContain('지원을 거절했어요.'));
});

it('summarizes remaining roles and the deadline', () => {
  expect(recruitSummary({ ...base, deadline: todayKst() })).toBe('백엔드 1명 남음 · 오늘 마감');
  expect(recruitSummary({ ...base, roles: [base.roles[1]!] })).toMatch(/^모집 완료 · D-\d+$/);
  expect(recruitSummary({ ...base, status: 'CLOSED' })).toBe('모집 마감');
});
