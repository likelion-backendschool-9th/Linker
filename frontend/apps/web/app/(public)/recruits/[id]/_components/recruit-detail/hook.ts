'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useRequireLogin } from '@/features/auth/use-require-login';
import { ApiError } from '@/lib/api/api-error';
import { isSharedApiError } from '@/lib/api/handle-api-error';
import { useViewer } from '@/lib/auth/viewer-context';
import { daysUntil } from '@/lib/format/time';
import { useOverlay } from '@/lib/navigation/use-overlay';
import { toast } from '@/stores/toast-store';

import {
  cancelApplication,
  recruitDetailOptions,
  type RecruitDetail as Detail,
} from '../../_lib/detail-queries';

export function useRecruitDetail(recruitId: string) {
  const viewer = useViewer();
  const detail = useQuery(recruitDetailOptions(viewer.login, recruitId));

  return {
    detail,
    recruit: detail.data,
  };
}

export function usePostView(recruit: Detail) {
  const days = daysUntil(recruit.deadline);
  const closed = recruit.status === 'CLOSED' || days < 0;
  return { days, closed };
}

export function useActionPanel(recruit: Detail) {
  const viewer = useViewer();
  const requireLogin = useRequireLogin();
  const client = useQueryClient();
  const applySheet = useOverlay('recruit-apply');
  const applicantsSheet = useOverlay('recruit-applicants');
  const confirm = useOverlay('application-cancel');
  const cancel = useMutation({
    mutationFn: cancelApplication,
    onSuccess: async () => {
      confirm.close();
      toast('지원을 취소했어요.');
      await client.invalidateQueries({ queryKey: ['recruits'] });
    },
    // The server copy, then the CTA catches up with the real status
    onError: async (error) => {
      if (isSharedApiError(error)) return;
      if (error instanceof ApiError && error.status < 500) {
        // NOT_PENDING: accepted, rejected or expired meanwhile. NOT_FOUND: no longer mine to cancel
        confirm.close();
        toast(error.message, { tone: error.code === 'NOT_PENDING' ? 'info' : 'error' });
        await client.invalidateQueries({ queryKey: ['recruits'] });
        return;
      }
      // 5xx or no answer: the confirm stays open, so "취소하기" can be pressed again
      toast('지원을 취소하지 못했어요. 잠시 후 다시 시도해 주세요.', { tone: 'error' });
    },
  });
  const mine = recruit.myApplication;
  const suspended = viewer.status === 'SUSPENDED';

  return {
    viewer,
    mine,
    suspended,
    confirm,
    cancelPending: cancel.isPending,
    openApply: () => {
      if (suspended || !requireLogin()) return;
      applySheet.open();
    },
    openApplicants: () => applicantsSheet.open(),
    openCancel: () => {
      if (mine?.status === 'PENDING') confirm.open(String(mine.id));
    },
    confirmCancel: () => {
      if (mine?.status === 'PENDING' && String(mine.id) === confirm.id && !suspended)
        cancel.mutate(mine.id);
    },
  };
}
