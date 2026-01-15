'use client';

import { useQuery } from '@tanstack/react-query';
import { FolderGit2, GitPullRequest } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '~/components/ui/empty';
import { Skeleton } from '~/components/ui/skeleton';
import { giteaQueries } from '~/lib/queries/gitea';

function RepositoryCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-24" />
      </CardHeader>
      <CardFooter>
        <Skeleton className="h-9 w-36" />
      </CardFooter>
    </Card>
  );
}

export default function Page() {
  const { data, isLoading } = useQuery(giteaQueries.repos.search());

  if (isLoading) {
    return (
      <main className="container mx-auto p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <RepositoryCardSkeleton key={i} />
          ))}
        </div>
      </main>
    );
  }

  if (!data?.data.length) {
    return (
      <main className="container mx-auto flex min-h-[50vh] items-center justify-center p-4">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderGit2 />
            </EmptyMedia>
            <EmptyTitle>No repositories</EmptyTitle>
            <EmptyDescription>
              No repositories found. Create a repository to get started.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.data.map((repository) => (
          <Card key={repository.id}>
            <CardHeader>
              <CardTitle>{repository.name}</CardTitle>
              <CardDescription>{repository.owner.username}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild size="sm" variant="outline">
                <Link
                  href={`/${repository.owner.username}/${repository.name}/pulls`}
                >
                  <GitPullRequest className="size-4" />
                  <Badge variant="secondary">
                    {repository.open_pr_counter}
                  </Badge>
                  Pull Requests
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
