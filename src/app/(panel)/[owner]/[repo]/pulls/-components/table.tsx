'use client';

import { useQuery } from '@tanstack/react-query';
import { ChevronsLeft, GitPullRequest, Play } from 'lucide-react';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '~/components/ui/empty';
import { Skeleton } from '~/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/ui/tooltip';
import { giteaQueries } from '~/lib/queries/gitea';
import { cn } from '~/lib/utils';
import type { User } from '~/types/gitea/user';

interface PullRequestTableProps {
  owner: string;
  repo: string;
}

function TableRowSkeleton() {
  return (
    <TableRow>
      <TableCell>
        <Skeleton className="h-4 w-12" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-4 w-64" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-5 w-14" />
      </TableCell>
      <TableCell>
        <div className="flex -space-x-2">
          <Skeleton className="size-7 rounded-full" />
          <Skeleton className="size-7 rounded-full" />
        </div>
      </TableCell>
      <TableCell>
        <div className="flex -space-x-2">
          <Skeleton className="size-7 rounded-full" />
        </div>
      </TableCell>
    </TableRow>
  );
}

function UserAvatarStack({ users }: { users: Array<User> | null }) {
  if (!users?.length) {
    return <span className="text-muted-foreground">—</span>;
  }

  return (
    <div className="flex -space-x-2">
      {users.slice(0, 3).map((user) => (
        <Tooltip key={user.username}>
          <TooltipTrigger asChild>
            <Avatar className="size-7 border-2 border-background">
              <AvatarImage src={user.avatar_url} />
              <AvatarFallback className="text-xs">
                {user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent>{user.username}</TooltipContent>
        </Tooltip>
      ))}
      {users.length > 3 && (
        <Avatar className="size-7 border-2 border-background">
          <AvatarFallback className="text-xs">
            +{users.length - 3}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

export function PullRequestTable({ owner, repo }: PullRequestTableProps) {
  const { data, isLoading } = useQuery(
    giteaQueries.repos.pulls(owner, repo, { limit: 100 }),
  );

  if (isLoading) {
    return (
      <main className="container mx-auto p-4">
        <div className="overflow-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-20">#</TableHead>
                <TableHead>Title</TableHead>
                <TableHead className="w-24">State</TableHead>
                <TableHead className="w-32">Assignees</TableHead>
                <TableHead className="w-32">Reviewers</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 5 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    );
  }

  if (!data?.length) {
    return (
      <main className="container mx-auto flex min-h-[50vh] items-center justify-center p-4">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <GitPullRequest />
            </EmptyMedia>
            <EmptyTitle>No pull requests</EmptyTitle>
            <EmptyDescription>
              This repository has no pull requests yet.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4">
      <div className="overflow-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">#</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="w-24">State</TableHead>
              <TableHead className="w-32">Assignees</TableHead>
              <TableHead className="w-32">Reviewers</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((pull) => (
              <TableRow
                key={pull.id}
                className={cn(
                  pull.state === 'closed' && 'text-muted-foreground',
                )}
              >
                <TableCell className="font-mono">{pull.number}</TableCell>
                <TableCell className="font-medium">
                  {pull.title}
                  <br />
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <span className="text-xs italic">
                        Created at {new Date(pull.created_at).toLocaleString()}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Badge variant="secondary">{pull.base.label}</Badge>{' '}
                      <ChevronsLeft className="inline size-4" />
                      <Badge variant="secondary">{pull.head.label}</Badge>
                    </span>
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={pull.state === 'closed' ? 'secondary' : 'default'}
                  >
                    {pull.state}
                  </Badge>
                </TableCell>
                <TableCell>
                  <UserAvatarStack
                    users={pull.assignee ? [pull.assignee] : pull.assignees}
                  />
                </TableCell>
                <TableCell>
                  <UserAvatarStack users={pull.requested_reviewers} />
                </TableCell>
                <TableCell>
                  <Button asChild size="icon-lg" variant="outline">
                    <Link href={`/${owner}/${repo}/pulls/${pull.number}`}>
                      <Play />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
