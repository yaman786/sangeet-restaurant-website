import type { Metadata } from 'next';
import PickupMenuPage from '@/_pages/PickupMenuPage';
import StandaloneLayout from '@/layouts/StandaloneLayout';

export const metadata: Metadata = {
  title: 'Order Pick-Up | Sangeet Restaurant Wan Chai',
  description:
    'Order authentic Indian & Nepali dishes online for self pick-up at 17 Fenwick Street, Wan Chai, Hong Kong. Ready in ~20–25 mins. Free delivery available for HK Island orders over HK$1,000.',
};

export default function Page() {
  return (
    <StandaloneLayout>
      <PickupMenuPage />
    </StandaloneLayout>
  );
}
