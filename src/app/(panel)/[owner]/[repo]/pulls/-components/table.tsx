'use client';

import { useQuery } from '@tanstack/react-query';

import { giteaQueries } from '~/lib/queries/gitea';

interface PullRequestTableProps {
  owner: string;
  repo: string;
}

export function PullRequestTable({ owner, repo }: PullRequestTableProps) {
  useQuery(giteaQueries.repos.pulls(owner, repo));

  return null;
}
