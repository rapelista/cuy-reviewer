'use client';

import { useQuery } from '@tanstack/react-query';

import { Table, TableBody, TableCell, TableRow } from '~/components/ui/table';
import { giteaQueries } from '~/lib/queries/gitea';
import { cn } from '~/lib/utils';

interface PullRequestTableProps {
  owner: string;
  repo: string;
}

export function PullRequestTable({ owner, repo }: PullRequestTableProps) {
  const { data } = useQuery(
    giteaQueries.repos.pulls(owner, repo, { limit: 100 }),
  );

  return (
    <main className="container mx-auto p-4">
      <div className="border rounded-lg overflow-auto">
        <Table>
          <TableBody>
            {data?.map((pull) => {
              return (
                <TableRow
                  key={pull.id}
                  className={cn(
                    pull.state === 'closed' ? 'text-muted-foreground' : '',
                  )}
                >
                  <TableCell>#{pull.number}</TableCell>
                  <TableCell>{pull.title}</TableCell>
                  <TableCell>
                    {pull.assignees?.map((a) => a.username).join(', ')}
                  </TableCell>
                  <TableCell>
                    {pull.requested_reviewers
                      ?.map((a) => a.username)
                      .join(', ')}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
