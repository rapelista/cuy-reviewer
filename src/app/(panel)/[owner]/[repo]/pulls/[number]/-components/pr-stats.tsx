import {
  CheckCircle2,
  FileCode,
  GitMerge,
  MessageSquare,
  Minus,
  Plus,
  Users,
  XCircle,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/ui/tooltip';
import type { PullRequest } from '~/types/gitea/pull-request';
import type { User } from '~/types/gitea/user';

interface PRStatsProps {
  pullRequest: PullRequest;
}

function UserAvatarList({ users }: { users: Array<User> | null }) {
  if (!users?.length) {
    return <span className="text-muted-foreground text-sm">None</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {users.map((user) => (
        <Tooltip key={user.username}>
          <TooltipTrigger asChild>
            <Avatar className="size-8 border-2 border-background">
              <AvatarImage src={user.avatar_url} />
              <AvatarFallback className="text-xs">
                {user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent>{user.username}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export function PRStats({ pullRequest }: PRStatsProps) {
  const assignees = pullRequest.assignee
    ? [pullRequest.assignee]
    : pullRequest.assignees;

  return (
    <div className="w-full space-y-4 lg:w-80">
      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <GitMerge className="size-4" />
            Merge Status
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          {pullRequest.merged ? (
            <div className="flex items-center gap-2 text-purple-600">
              <CheckCircle2 className="size-5" />
              <span className="font-medium">Merged</span>
            </div>
          ) : pullRequest.mergeable ? (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="size-5" />
              <span className="font-medium">Can be merged</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-red-600">
              <XCircle className="size-5" />
              <span className="font-medium">Has conflicts</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <FileCode className="size-4" />
            Changes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">Files changed</span>
            <span className="font-mono text-sm">
              {pullRequest.changed_files}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-green-600">
              <Plus className="size-3" />
              Additions
            </span>
            <span className="font-mono text-sm text-green-600">
              +{pullRequest.additions}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-red-600">
              <Minus className="size-3" />
              Deletions
            </span>
            <span className="font-mono text-sm text-red-600">
              -{pullRequest.deletions}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <MessageSquare className="size-4" />
            Comments
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">
              Total comments
            </span>
            <span className="font-mono text-sm">{pullRequest.comments}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">
              Review comments
            </span>
            <span className="font-mono text-sm">
              {pullRequest.review_comments}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Users className="size-4" />
            Assignees
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          <UserAvatarList users={assignees} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Users className="size-4" />
            Reviewers
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          <UserAvatarList users={pullRequest.requested_reviewers} />
        </CardContent>
      </Card>
    </div>
  );
}
