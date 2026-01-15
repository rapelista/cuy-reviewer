import { queryOptions } from '@tanstack/react-query';

import type { ChangedFile } from '~/types/gitea/changed-file';
import type { Commit } from '~/types/gitea/commit';
import type { PullRequest } from '~/types/gitea/pull-request';
import type { PullReview } from '~/types/gitea/pull-review';
import type { Repository } from '~/types/gitea/repository';
import type { ListResponse } from '~/types/response';

export const giteaQueries = {
  repos: {
    search: (params: object = {}) =>
      queryOptions<ListResponse<Repository>>({
        queryKey: [['gitea', 'repos/search', params]],
      }),

    pulls: (owner: string, repo: string, params: object = {}) =>
      queryOptions<Array<PullRequest>>({
        queryKey: [['gitea', `repos/${owner}/${repo}/pulls`, params]],
      }),

    pull: (owner: string, repo: string, index: number) =>
      queryOptions<PullRequest>({
        queryKey: [['gitea', `repos/${owner}/${repo}/pulls/${index}`]],
      }),

    pullCommits: (
      owner: string,
      repo: string,
      index: number,
      params: object = {},
    ) =>
      queryOptions<Array<Commit>>({
        queryKey: [
          ['gitea', `repos/${owner}/${repo}/pulls/${index}/commits`, params],
        ],
      }),

    pullFiles: (
      owner: string,
      repo: string,
      index: number,
      params: object = {},
    ) =>
      queryOptions<Array<ChangedFile>>({
        queryKey: [
          ['gitea', `repos/${owner}/${repo}/pulls/${index}/files`, params],
        ],
      }),

    pullReviews: (
      owner: string,
      repo: string,
      index: number,
      params: object = {},
    ) =>
      queryOptions<Array<PullReview>>({
        queryKey: [
          ['gitea', `repos/${owner}/${repo}/pulls/${index}/reviews`, params],
        ],
      }),
  },
};
