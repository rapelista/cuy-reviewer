'use client';

import { useQuery } from '@tanstack/react-query';
import { AlertCircle, GitPullRequest } from 'lucide-react';

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '~/components/ui/empty';
import { Skeleton } from '~/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { giteaQueries } from '~/lib/queries/gitea';

import { PRBody } from './pr-body';
import { PRCommits } from './pr-commits';
import { PRFiles } from './pr-files';
import { PRHeader } from './pr-header';
import { PRReviews } from './pr-reviews';
import { PRStats } from './pr-stats';

interface PullRequestDetailProps {
  owner: string;
  repo: string;
  number: number;
}

function DetailSkeleton() {
  return (
    <main className="container mx-auto p-4">
      <div className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="flex gap-6">
          <div className="flex-1 space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-48 w-full" />
          </div>
          <div className="w-80 space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    </main>
  );
}

export function PullRequestDetail({
  owner,
  repo,
  number,
}: PullRequestDetailProps) {
  const { data, isLoading, isError } = useQuery(
    giteaQueries.repos.pull(owner, repo, number),
  );

  if (isLoading) {
    return <DetailSkeleton />;
  }

  if (isError || !data) {
    return (
      <main className="container mx-auto flex min-h-[50vh] items-center justify-center p-4">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <AlertCircle />
            </EmptyMedia>
            <EmptyTitle>Pull request not found</EmptyTitle>
            <EmptyDescription>
              The pull request #{number} could not be loaded.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4">
      <PRHeader pullRequest={data} />

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <div className="flex-1 space-y-6">
          <PRBody pullRequest={data} />

          <Tabs defaultValue="commits">
            <TabsList>
              <TabsTrigger value="commits">
                <GitPullRequest className="size-4" />
                Commits
              </TabsTrigger>
              <TabsTrigger value="files">Files Changed</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="commits">
              <PRCommits number={number} owner={owner} repo={repo} />
            </TabsContent>

            <TabsContent value="files">
              <PRFiles number={number} owner={owner} repo={repo} />
            </TabsContent>

            <TabsContent value="reviews">
              <PRReviews number={number} owner={owner} repo={repo} />
            </TabsContent>
          </Tabs>
        </div>

        <PRStats pullRequest={data} />
      </div>
    </main>
  );
}
