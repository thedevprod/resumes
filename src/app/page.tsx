import { getServerSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { LandingClient } from '@/components/landing/LandingClient';

export default async function HomePage() {
  const session = await getServerSession();

  // If already logged in with a real Google account, go to dashboard
  if (session && !session.user?.isGuest) {
    redirect('/dashboard');
  }

  return <LandingClient />;
}
