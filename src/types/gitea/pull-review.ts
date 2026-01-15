import type { User } from './user';

export type ReviewState =
  | 'APPROVED'
  | 'PENDING'
  | 'COMMENT'
  | 'REQUEST_CHANGES'
  | 'REQUEST_REVIEW'
  | (string & {});

export type PullReview = {
  id: number;
  user: User;
  state: ReviewState;
  body: string;
  html_url: string;
  pull_request_url: string;
  commit_id: string;
  comments_count: number;
  submitted_at: string;
  updated_at: string;
  stale: boolean;
  official: boolean;
  dismissed: boolean;
};
