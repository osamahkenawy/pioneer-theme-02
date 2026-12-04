import { notFound } from 'next/navigation';
import BreadCumb from '@/app/Components/Common/BreadCumb';
import ServiceMenu from '@/app/Components/Booking/ServiceMenu';
import { SERVICE_CATEGORIES, findCategory } from '@/app/Data/serviceMenu';

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = findCategory(slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function ServiceCategoryPage({ params }) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title={category.title} />
      <ServiceMenu slug={slug} />
    </div>
  );
}
