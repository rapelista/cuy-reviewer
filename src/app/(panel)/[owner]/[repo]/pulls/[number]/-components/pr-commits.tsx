'use client';

import { useQuery } from '@tanstack/react-query';
import { GitCommit } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Card, CardContent } from '~/components/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '~/components/ui/empty';
import { Skeleton } from '~/components/ui/skeleton';
import { giteaQueries } from '~/lib/queries/gitea';

interface PRCommitsProps {
  owner: string;
  repo: string;
  number: number;
}

function CommitSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="h-6 w-20" />
    </div>
  );
}

export function PRCommits({ owner, repo, number }: PRCommitsProps) {
  const { data, isLoading } = useQuery(
    giteaQueries.repos.pullCommits(owner, repo, number),
  );

  if (isLoading) {
    return (
      <Card className="mt-4 py-0">
        <CardContent className="divide-y px-0">
          {Array.from({ length: 3 }).map((_, i) => (
            <CommitSkeleton key={i} />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!data?.length) {
    return (
      <div className="mt-4 flex justify-center py-8">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <GitCommit />
            </EmptyMedia>
            <EmptyTitle>No commits</EmptyTitle>
            <EmptyDescription>
              This pull request has no commits.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return (
    <Card className="py-0 mt-4">
      <CardContent className="divide-y px-0">
        {data.map((commit) => (
          <div key={commit.sha} className="flex items-start gap-4 p-4">
            <Avatar className="size-10">
              {commit.author?.avatar_url ? (
                <AvatarImage src={commit.author.avatar_url} />
              ) : null}
              <AvatarFallback className="text-xs">
                {(commit.author?.username || commit.commit.author.name)
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">
                {commit.commit.message.split('\n')[0]}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                <span className="font-medium text-foreground">
                  {commit.author?.username || commit.commit.author.name}
                </span>{' '}
                committed on{' '}
                {new Date(commit.commit.author.date).toLocaleDateString(
                  'en-US',
                  {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  },
                )}
              </p>
            </div>

            <code className="bg-muted rounded px-2 py-1 font-mono text-xs">
              {commit.sha.slice(0, 7)}
            </code>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
