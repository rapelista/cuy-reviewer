import type { User } from './user';

export type PullRequest = {
  id: number;
  assignee: User | null;
  assignees: Array<User> | null;
  number: number;
  requested_reviewers: Array<User> | null;
  state: 'closed' | (string & {});
  title: string;
};
