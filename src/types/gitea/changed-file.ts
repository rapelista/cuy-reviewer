export type ChangedFile = {
  filename: string;
  previous_filename?: string;
  status: 'added' | 'modified' | 'deleted' | 'renamed' | (string & {});
  additions: number;
  deletions: number;
  changes: number;
  html_url: string;
  contents_url: string;
  raw_url: string;
};
