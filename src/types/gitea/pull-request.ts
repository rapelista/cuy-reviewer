export type PullRequest = {
  id: number;
  assignees: Array<{
    username: string;
  }> | null;
  number: number;
  requested_reviewers: Array<{
    username: string;
  }> | null;
  state: 'closed' | (string & {});
  title: string;
};
