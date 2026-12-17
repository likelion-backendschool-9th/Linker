'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Route } from 'next';
import { useRouter } from 'next/navigation';

import { useRequireLogin } from '@/features/auth/use-require-login';
import { reportTargetId } from '@/features/report/report-target';
import { ApiError } from '@/lib/api/api-error';
import { isSharedApiError } from '@/lib/api/handle-api-error';
import { useViewer } from '@/lib/auth/viewer-context';
import { useOverlay } from '@/lib/navigation/use-overlay';
import { toast } from '@/stores/toast-store';

import { deletePost, postDetailOptions, type PostDetail } from '../../_lib/post-detail-queries';

const DELETE_ID = 'post';

/**
 * Header "더보기" dropdown (Figma 622:216). The header sits outside PostDetail, so it reads the
 * post from the query cache the page already filled. Guests get the login prompt instead.
 */
export function usePostMenuButton(postId: string) {
  const viewer = useViewer();
  const router = useRouter();
  const requireLogin = useRequireLogin();
  const report = useOverlay('report');
  const deleteDialog = useOverlay('delete-confirm');
  const post = useQuery(postDetailOptions(viewer.login, postId)).data;

  return {
    post,
    isGuest: viewer.role === 'guest',
    promptLogin: () => requireLogin(),
    openReport: () => {
      if (post) report.open(reportTargetId('POST', post.id));
    },
    openEdit: () => router.push(`/posts/${postId}/edit` as Route),
    openDelete: () => deleteDialog.open(DELETE_ID),
  };
}

/** Delete confirm opened from the dropdown (author only) */
export function usePostDeleteDialog(post: PostDetail) {
  const router = useRouter();
  const client = useQueryClient();
  const deleteDialog = useOverlay('delete-confirm');

  const remove = useMutation({
    mutationFn: () => deletePost(String(post.id)),
    onSuccess: async () => {
      toast('게시물을 삭제했어요.');
      await deleteDialog.closeAnd(() => router.replace('/feed'));
      await client.invalidateQueries({ queryKey: ['posts'] });
    },
    // The server copy for each branch (403 not mine, 404 gone)
    onError: async (error) => {
      if (isSharedApiError(error)) return;
      if (error instanceof ApiError && error.code === 'NOT_FOUND') {
        // Already deleted, or hidden by review or a block: nothing left here, so back to the feed
        toast(error.message, { tone: 'info' });
        await deleteDialog.closeAnd(() => router.replace('/feed'));
        await client.invalidateQueries({ queryKey: ['posts'] });
        return;
      }
      if (error instanceof ApiError && error.status < 500) {
        deleteDialog.close();
        toast(error.message, { tone: 'error' });
        return;
      }
      // 5xx or no answer: the confirm stays open, so "삭제" can be pressed again
      toast('게시물을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.', { tone: 'error' });
    },
  });

  return {
    overlay: { ...deleteDialog, isOpen: deleteDialog.isOpen && deleteDialog.id === DELETE_ID },
    removePending: remove.isPending,
    confirmDelete: () => {
      if (!remove.isPending) remove.mutate();
    },
  };
}
