import EngagementInvite from '@/components/EngagementInvite';

interface PageProps {
  searchParams: Promise<{ guest?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialGuestParam = typeof params.guest === 'string' ? params.guest : undefined;

  return <EngagementInvite initialGuestParam={initialGuestParam} />;
}
