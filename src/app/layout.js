import { Archivo, Roboto } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "slick-carousel/slick/slick.css";
import "./assets/main.css";
import "./Components/Booking/booking.css";

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500','700', '900'],
  variable: '--body-font',
});
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--heading-font',
});

export const metadata = {
  title: {
    absolute: '',
    default: 'Pioneer Car Service Center | Car Service and Repair in the UAE',
    template: '%s | Pioneer Car Service Center',
  },
  description: 'Book car servicing and repairs online at Pioneer Car Service Center in Abu Dhabi, Dubai, Sharjah and Al Ain.',
  openGraph: {
    title: 'Pioneer Car Service Center',
    description: 'Book car servicing and repairs online in Abu Dhabi, Dubai, Sharjah and Al Ain.',
    image: '/openGraphImage.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="author" content="Pioneer Car Service Center" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${roboto.variable} ${archivo.variable}`}>
        {children}
      </body>
    </html>
  );
}
