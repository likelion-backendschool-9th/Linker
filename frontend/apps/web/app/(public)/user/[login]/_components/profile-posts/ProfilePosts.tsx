'use client';

import { HeartBoldIcon } from '@solar-icons/static/bold/heart';
import { ChatRoundLinearIcon } from '@solar-icons/static/linear/chat-round';
import Image from 'next/image';
import Link from 'next/link';

import { PostCard } from '@/app/(public)/feed/_components/post-card/PostCard';
import { Button } from '@/components/ui/button/Button';
import { Icon } from '@/components/ui/icon';

import styles from '../profile.module.css';
import { useProfilePosts } from './hook';

type ProfilePostsProps = {
  login: string;
  embedded?: boolean;
  /** Posts the author pinned as featured (Policy "Pinned featured posts"): their card shows "대표" */
  pinnedPostIds?: number[];
};

export function ProfilePosts({ login, embedded = false, pinnedPostIds = [] }: ProfilePostsProps) {
  const posts = useProfilePosts(login);

  return (
    <section
      className={embedded ? styles.embeddedWork : `${styles.section} ${styles.span}`}
      aria-labelledby="posts-title"
    >
      <h2 id="posts-title" className={embedded ? 'sr-only' : undefined}>
        작업물
      </h2>
      {posts.isPending ? (
        <p role="status">작업물을 불러오고 있어요.</p>
      ) : posts.isError ? (
        <div>
          <p role="alert">작업물을 불러오지 못했어요.</p>
          <Button variant="outline" onClick={() => void posts.refetch()}>
            다시 시도
          </Button>
        </div>
      ) : posts.data.items.length === 0 ? (
        <p className={embedded ? `${styles.empty} ${styles.emptyCentered}` : styles.empty}>
          완성된 프로젝트가 없어요
        </p>
      ) : (
        <ul className={embedded ? styles.workGrid : styles.postList}>
          {posts.data.items.map((post) => (
            <li key={post.id}>
              {embedded ? (
                <article className={styles.workCard}>
                  <span className={styles.workCover}>
                    {post.coverUrl && <Image src={post.coverUrl} alt="" fill sizes="164px" />}
                    {pinnedPostIds.includes(post.id) && (
                      <span className={styles.workPin}>대표</span>
                    )}
                  </span>
                  <div className={styles.workBody}>
                    <h3 className={styles.workTitle}>
                      <Link className={styles.workLink} href={`/posts/${post.id}?from=profile`}>
                        {post.intro}
                      </Link>
                    </h3>
                    {post.excerpt && <p className={styles.workSummary}>{post.excerpt}</p>}
                  </div>
                  <p className={styles.workStats}>
                    <span className={styles.workStat}>
                      <Icon svg={HeartBoldIcon} className={styles.workStatIcon} />
                      <span className="sr-only">좋아요 </span>
                      {post.likeCount}
                    </span>
                    <span className={styles.workStat}>
                      <Icon svg={ChatRoundLinearIcon} className={styles.workStatIcon} />
                      <span className="sr-only">댓글 </span>
                      {post.commentCount}
                    </span>
                  </p>
                </article>
              ) : (
                <PostCard post={post} whyShown={null} from="profile" titleLevel={3} />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
