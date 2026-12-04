import BreadCumb from '@/app/Components/Common/BreadCumb';
import Locations from '@/app/Components/Booking/Locations';

export const metadata = { title: 'Locations' };

export default function LocationsPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Our Locations" />
      <Locations />
    </div>
  );
}
