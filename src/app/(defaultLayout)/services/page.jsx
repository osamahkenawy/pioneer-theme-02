import BreadCumb from '@/app/Components/Common/BreadCumb';
import ServiceCategoryGrid from '@/app/Components/Booking/ServiceCategoryGrid';
import CarBar from '@/app/Components/Booking/CarBar';
import HowItWorks from '@/app/Components/Booking/HowItWorks';

export const metadata = { title: 'Book a service' };

export default function ServicesMenuPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Book a Service" />
      <div className="container pb-top-gap"><CarBar /></div>
      <ServiceCategoryGrid />
      <HowItWorks />
    </div>
  );
}
