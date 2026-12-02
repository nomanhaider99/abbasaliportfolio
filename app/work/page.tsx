import type { Metadata } from 'next';
import WorkIndex from '@/components/work/WorkIndex';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected logo, branding, graphic, web and app design projects by Abbas Ali.',
};

export default function WorkPage() {
  return <WorkIndex />;
}
