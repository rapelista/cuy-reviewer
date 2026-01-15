import { ChevronsLeft, GitMerge, GitPullRequest } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import type { PullRequest } from '~/types/gitea/pull-request';

interface PRHeaderProps {
  pullRequest: PullRequest;
}

function getStateBadge(pullRequest: PullRequest) {
  if (pullRequest.merged) {
    return (
      <Badge className="bg-purple-600 hover:bg-purple-700" variant="default">
        <GitMerge className="mr-1 size-3" />
        Merged
      </Badge>
    );
  }

  if (pullRequest.state === 'closed') {
    return (
      <Badge variant="destructive">
        <GitPullRequest className="mr-1 size-3" />
        Closed
      </Badge>
    );
  }

  if (pullRequest.draft) {
    return (
      <Badge variant="secondary">
        <GitPullRequest className="mr-1 size-3" />
        Draft
      </Badge>
    );
  }

  return (
    <Badge className="bg-green-600 hover:bg-green-700" variant="default">
      <GitPullRequest className="mr-1 size-3" />
      Open
    </Badge>
  );
}

export function PRHeader({ pullRequest }: PRHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold">
            {pullRequest.title}{' '}
            <span className="text-muted-foreground font-normal">
              #{pullRequest.number}
            </span>
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {getStateBadge(pullRequest)}

            <span className="text-muted-foreground text-sm">
              <Avatar className="mr-1 inline-block size-5 align-middle">
                <AvatarImage src={pullRequest.user.avatar_url} />
                <AvatarFallback className="text-xs">
                  {pullRequest.user.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">
                {pullRequest.user.username}
              </span>{' '}
              wants to merge into{' '}
              <Badge variant="outline">{pullRequest.base.label}</Badge>
              <ChevronsLeft className="mx-1 inline size-4" />
              <Badge variant="outline">{pullRequest.head.label}</Badge>
            </span>
          </div>
        </div>
      </div>

      <div className="text-muted-foreground flex items-center gap-4 text-sm">
        <span>
          Created{' '}
          {new Date(pullRequest.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
        <span>
          Updated{' '}
          {new Date(pullRequest.updated_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
        {pullRequest.merged && pullRequest.merged_at && (
          <span>
            Merged{' '}
            {new Date(pullRequest.merged_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        )}
      </div>
    </div>
  );
}
