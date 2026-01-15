import { PullRequestTable } from './-components/table';

interface Params {
  owner: string;
  repo: string;
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { owner, repo } = await params;

  return <PullRequestTable owner={owner} repo={repo} />;
}
