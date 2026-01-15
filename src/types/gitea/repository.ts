export type Repository = {
  id: number;
  name: string;
  open_pr_counter: number;
  owner: {
    username: string;
  };
};
