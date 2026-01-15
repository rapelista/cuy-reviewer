'use client';

import { useQuery } from '@tanstack/react-query';
import { FileCode, FileMinus, FilePlus, FileX } from 'lucide-react';

import { Badge } from '~/components/ui/badge';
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
import { cn } from '~/lib/utils';

interface PRFilesProps {
  owner: string;
  repo: string;
  number: number;
}

function FileSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4">
      <Skeleton className="size-5" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="ml-auto h-4 w-24" />
    </div>
  );
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'added':
      return <FilePlus className="size-4 text-green-600" />;
    case 'deleted':
      return <FileX className="size-4 text-red-600" />;
    case 'renamed':
      return <FileCode className="size-4 text-blue-600" />;
    default:
      return <FileMinus className="size-4 text-yellow-600" />;
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'added':
      return (
        <Badge className="bg-green-100 text-green-800" variant="outline">
          Added
        </Badge>
      );
    case 'deleted':
      return (
        <Badge className="bg-red-100 text-red-800" variant="outline">
          Deleted
        </Badge>
      );
    case 'renamed':
      return (
        <Badge className="bg-blue-100 text-blue-800" variant="outline">
          Renamed
        </Badge>
      );
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-800" variant="outline">
          Modified
        </Badge>
      );
  }
}

export function PRFiles({ owner, repo, number }: PRFilesProps) {
  const { data, isLoading } = useQuery(
    giteaQueries.repos.pullFiles(owner, repo, number),
  );

  if (isLoading) {
    return (
      <Card className="mt-4 py-0">
        <CardContent className="divide-y px-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <FileSkeleton key={i} />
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
              <FileCode />
            </EmptyMedia>
            <EmptyTitle>No files changed</EmptyTitle>
            <EmptyDescription>
              This pull request has no file changes.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return (
    <Card className="mt-4 py-0">
      <CardContent className="divide-y px-0">
        {data.map((file) => (
          <div
            key={file.filename}
            className="flex items-center gap-4 p-4 hover:bg-muted/50"
          >
            {getStatusIcon(file.status)}

            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-sm">{file.filename}</p>
              {file.previous_filename && (
                <p className="text-muted-foreground truncate text-xs">
                  Renamed from {file.previous_filename}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {getStatusBadge(file.status)}
              <span
                className={cn(
                  'font-mono text-xs',
                  file.additions > 0 && 'text-green-600',
                )}
              >
                +{file.additions}
              </span>
              <span
                className={cn(
                  'font-mono text-xs',
                  file.deletions > 0 && 'text-red-600',
                )}
              >
                -{file.deletions}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
