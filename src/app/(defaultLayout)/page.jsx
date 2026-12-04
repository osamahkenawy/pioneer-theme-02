import React from 'react';
import HeroBanner1 from '../Components/HeroBanner/HeroBanner1';
import About1 from '../Components/About/About1';
import Choose1 from '../Components/Choose/Choose1';
import Project1 from '../Components/Project/Project1';
import Contact1 from '../Components/ContactInfo/Contact1';
import Testimonial1 from '../Components/Testimonial/Testimonial1';
import FeaturedArticles from '../Components/Booking/FeaturedArticles';
import QuickBook from '../Components/Booking/QuickBook';
import HowItWorks from '../Components/Booking/HowItWorks';
import ServiceCategoryGrid from '../Components/Booking/ServiceCategoryGrid';
import OffersGrid from '../Components/Booking/OffersGrid';
import CareStages from '../Components/Booking/CareStages';
import BrandsStrip from '../Components/Booking/BrandsStrip';
import Circle360 from '../Components/Booking/Circle360';
import HomeFaq from '../Components/Booking/HomeFaq';

/* Home page, in the reference site's order: hero and booking, how it works,
   choose a service, offers, care for every chapter, makes we service, the
   360 circle with key figures, articles, FAQ and reviews. The theme's own
   sections (about, why choose us, projects, contact) are kept in between. */
const page = () => {
    return (
        <div>
            <HeroBanner1></HeroBanner1>
            <QuickBook />
            <HowItWorks />
            <ServiceCategoryGrid />
            <OffersGrid />
            <CareStages />
            <About1
                img1="/assets/img/pioneer/reception-entrance.webp"
                img2="/assets/img/pioneer/reception-desk.webp"
                img3="/assets/img/pioneer/customer-lounge.webp"
                expNumber="4"
                expYers="Branches"
                expTitle="UAE"
                number="80077799"
                subTitle="About Pioneer"
                Title="Speedy Repairs Quality Results"
                Content="Pioneer Car Service Center is a multi-brand workshop serving individual drivers and corporate fleets across the UAE, with qualified technicians and dealer-level diagnostic equipment."
                feature1="Express Oil Change"
                feature2="Computerised Diagnostics"
                listItem={[
                    "Estimates approved by you before any work",
                    "Genuine, after-market or used parts: your choice",
                    "Status updates until your car is ready",
                ]}
                avatar="/assets/img/avatar_1.png"
                name="Ahmed Attia"
                designation="General Manager"
            ></About1>
            <BrandsStrip />
            <Choose1
                img1="/assets/img/pioneer/tech-lift.webp"
                content="Squeaking, grinding noises or a soft brake pedal are common signs your brakes need attention. Book a brake service and we check pads, discs and fluid."
                btnName="Book a brake service"
                btnUrl="/services/quick-mechanical-repairs"
                img2="/assets/img/pioneer/tech-diagnostics.webp"
                img3="/assets/img/pioneer/tech-engine.webp"
            ></Choose1>
            <Circle360 />
            <Project1></Project1>
            <FeaturedArticles />
            <HomeFaq />
            <Testimonial1
                subtitle="Testimonial"
                title="What our clients say <br> About Us"
                bgImg="/assets/img/before_after_bg_1.svg"
            ></Testimonial1>
            <Contact1
                Title="Contact Information"
                subTitle="Call, e-mail or visit any of our four branches across the UAE."
                address="Sharjah, Dubai, Abu Dhabi, Al Ain - UAE"
                email="info@pioneeruae.com"
                number="80077799"
                clientNumber="4"
                img="/assets/img/pioneer/advisors.webp"
                client="Branches in the UAE"
                subtitle2="Contact us"
                title2="Book an Appointment"
            ></Contact1>
        </div>
    );
};

export default page;
