import BreadCumb from '@/app/Components/Common/BreadCumb';
import OffersGrid from '@/app/Components/Booking/OffersGrid';
import CareStages from '@/app/Components/Booking/CareStages';

export const metadata = { title: 'Offers' };

export default function OffersPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Offers" />
      <OffersGrid withTitle={false} />
      <CareStages />
    </div>
  );
}
