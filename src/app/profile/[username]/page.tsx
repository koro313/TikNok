
import { ProfilePageContent } from '../ProfilePageContent';

export default function ProfilePage({ params }: { params: { username: string } }) {
  return <ProfilePageContent username={params.username} />;
}

    