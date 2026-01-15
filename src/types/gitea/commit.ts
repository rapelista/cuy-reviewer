import type { User } from './user';

export type CommitMeta = {
  sha: string;
  url: string;
  created: string;
};

export type CommitAuthor = {
  name: string;
  email: string;
  date: string;
};

export type CommitStats = {
  additions: number;
  deletions: number;
  total: number;
};

export type RepoCommit = {
  message: string;
  author: CommitAuthor;
  committer: CommitAuthor;
  url: string;
};

export type Commit = {
  sha: string;
  url: string;
  html_url: string;
  created: string;
  commit: RepoCommit;
  author: User | null;
  committer: User | null;
  parents: Array<CommitMeta>;
  stats?: CommitStats;
};
