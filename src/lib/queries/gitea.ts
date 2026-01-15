import { queryOptions } from '@tanstack/react-query';

import type { Repository } from '~/types/gitea/repository';
import type { ListResponse } from '~/types/response';

export const giteaQueries = {
  repos: {
    search: (params: object = {}) =>
      queryOptions<ListResponse<Repository>>({
        queryKey: [['gitea', 'repos/search', params]],
      }),

    pulls: (owner: string, repo: string) =>
      queryOptions({
        queryKey: [['gitea', `repos/${owner}/${repo}/pulls`]],
      }),
  },
};
