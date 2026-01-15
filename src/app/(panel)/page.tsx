'use client';

import { useQuery } from '@tanstack/react-query';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '~/components/ui/button';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from '~/components/ui/item';
import { giteaQueries } from '~/lib/queries/gitea';

export default function Page() {
  const { data } = useQuery(giteaQueries.repos.search());

  return (
    <main className="container mx-auto p-4">
      <div className="grid grid-cols-3 gap-4">
        {data?.data.map((repository) => {
          return (
            <Item key={repository.id} variant="outline">
              <ItemContent>
                <ItemTitle>{repository.name}</ItemTitle>
                <ItemDescription>{repository.owner.username}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button asChild size="sm" variant="outline">
                  <Link
                    href={`/${repository.owner.username}/${repository.name}/pulls`}
                  >
                    {repository.open_pr_counter} Pull Request
                    <ChevronRight />
                  </Link>
                </Button>
              </ItemActions>
            </Item>
          );
        })}
      </div>
    </main>
  );
}
