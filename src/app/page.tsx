import { getServerSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { LandingClient } from '@/components/landing/LandingClient';

export default async function HomePage() {
  const session = await getServerSession();

  // If already logged in, take them to the dashboard
  if (session) {
    redirect('/dashboard');
  }

  return <LandingClient />;
}
