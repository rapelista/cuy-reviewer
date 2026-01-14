import { SignInButton } from './-components/form';

export default function Page() {
  return (
    <div>
      <SignInButton
        clientId={process.env.AUTH_GITEA_CLIENT_ID!}
        url={process.env.AUTH_GITEA_URL!}
      />
    </div>
  );
}
