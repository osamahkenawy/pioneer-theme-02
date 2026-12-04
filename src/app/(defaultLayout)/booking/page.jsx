import BreadCumb from '@/app/Components/Common/BreadCumb';
import Checkout from '@/app/Components/Booking/Checkout';

export const metadata = { title: 'Your booking' };

export default function BookingPage() {
  return (
    <div>
      <BreadCumb bgImg="/assets/img/pioneer/page-banner.webp" Title="Your Booking" />
      <Checkout />
    </div>
  );
}
