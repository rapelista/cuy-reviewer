import { notFound } from 'next/navigation';

import { PullRequestDetail } from './-components/pull-request-detail';

interface Params {
  owner: string;
  repo: string;
  number: string;
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { owner, repo, number } = await params;
  const parsedNumber = Number(number);

  if (isNaN(parsedNumber)) {
    notFound();
  }

  return <PullRequestDetail number={parsedNumber} owner={owner} repo={repo} />;
}
