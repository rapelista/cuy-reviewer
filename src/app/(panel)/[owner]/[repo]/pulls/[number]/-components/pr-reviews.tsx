'use client';

import { useQuery } from '@tanstack/react-query';
import { CheckCircle, Clock, Eye, MessageCircle, XCircle } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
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
import type { ReviewState } from '~/types/gitea/pull-review';

interface PRReviewsProps {
  owner: string;
  repo: string;
  number: number;
}

function ReviewSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </div>
      <Skeleton className="h-6 w-24" />
    </div>
  );
}

function getReviewIcon(state: ReviewState) {
  switch (state) {
    case 'APPROVED':
      return <CheckCircle className="size-4 text-green-600" />;
    case 'REQUEST_CHANGES':
      return <XCircle className="size-4 text-red-600" />;
    case 'COMMENT':
      return <MessageCircle className="size-4 text-blue-600" />;
    case 'PENDING':
      return <Clock className="size-4 text-yellow-600" />;
    default:
      return <Eye className="size-4 text-muted-foreground" />;
  }
}

function getReviewBadge(state: ReviewState) {
  switch (state) {
    case 'APPROVED':
      return (
        <Badge className="bg-green-100 text-green-800" variant="outline">
          Approved
        </Badge>
      );
    case 'REQUEST_CHANGES':
      return (
        <Badge className="bg-red-100 text-red-800" variant="outline">
          Changes Requested
        </Badge>
      );
    case 'COMMENT':
      return (
        <Badge className="bg-blue-100 text-blue-800" variant="outline">
          Commented
        </Badge>
      );
    case 'PENDING':
      return (
        <Badge className="bg-yellow-100 text-yellow-800" variant="outline">
          Pending
        </Badge>
      );
    default:
      return <Badge variant="secondary">{state}</Badge>;
  }
}

export function PRReviews({ owner, repo, number }: PRReviewsProps) {
  const { data, isLoading } = useQuery(
    giteaQueries.repos.pullReviews(owner, repo, number),
  );

  if (isLoading) {
    return (
      <Card className="mt-4 py-0">
        <CardContent className="divide-y px-0">
          {Array.from({ length: 2 }).map((_, i) => (
            <ReviewSkeleton key={i} />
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
              <Eye />
            </EmptyMedia>
            <EmptyTitle>No reviews</EmptyTitle>
            <EmptyDescription>
              This pull request has no reviews yet.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return (
    <Card className="mt-4 py-0">
      <CardContent className="divide-y px-0">
        {data.map((review) => (
          <div key={review.id} className="flex items-start gap-4 p-4">
            <Avatar className="size-10">
              <AvatarImage src={review.user.avatar_url} />
              <AvatarFallback className="text-xs">
                {review.user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {getReviewIcon(review.state)}
                <span className="font-medium">{review.user.username}</span>
                {review.stale && (
                  <Badge className="text-xs" variant="secondary">
                    Stale
                  </Badge>
                )}
                {review.dismissed && (
                  <Badge className="text-xs" variant="secondary">
                    Dismissed
                  </Badge>
                )}
              </div>

              {review.body && (
                <p className="text-muted-foreground mt-1 text-sm">
                  {review.body}
                </p>
              )}

              <p className="text-muted-foreground mt-1 text-xs">
                {review.comments_count > 0 && (
                  <span>{review.comments_count} comments · </span>
                )}
                Submitted on{' '}
                {new Date(review.submitted_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>

            {getReviewBadge(review.state)}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
