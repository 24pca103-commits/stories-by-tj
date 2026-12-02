import ServicesContent from '@/components/services/ServicesContent';
import { STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Photography Services | ${STUDIO_INFO.name}`,
  description:
    'Wedding, pre-wedding, ceremony, maternity, newborn, birthday, portrait, corporate and product photography by Stories by TJ in Coimbatore.',
};

export default function ServicesPage() {
  return <ServicesContent />;
}
