import About1 from '@/app/Components/About/About1';
import BreadCumb from '@/app/Components/Common/BreadCumb';
import Process2 from '@/app/Components/Process/Process2';
import Testimonial2 from '@/app/Components/Testimonial/Testimonial2';
import React from 'react';

export const metadata = { title: 'About us' };

const page = () => {
    return (
        <div>
           <BreadCumb
                bgImg="/assets/img/pioneer/page-banner.webp"
                Title="About Us"
            ></BreadCumb>  
            <About1
                img1="/assets/img/pioneer/reception-entrance.webp"
                img2="/assets/img/pioneer/reception-desk.webp"
                img3="/assets/img/pioneer/customer-lounge.webp"
                expNumber="20+"
                expYers="Years"
                expTitle="Experience"
                number="80077799"
                subTitle="Who we are"
                Title="Pioneer Car Service Center"
                Content="Pioneer Car Service Center has served drivers and fleets in the UAE since 2004 as part of Mwasalat Holdings, with one goal: to raise the standard of vehicle maintenance."
                feature1="Express Oil Change"
                feature2="Computerised Diagnostics"
                listItem={[
                    "Make vehicle maintenance easier, faster and more durable",
                    "Deliver optimal performance and longevity for every car",
                    "No work starts before you approve the estimate",
                ]}
                avatar="/assets/img/avatar_1.png"
                name="Ahmed Attia"
                designation="General Manager"
            ></About1>
            <Testimonial2></Testimonial2>
            <Process2></Process2>
        </div>
    );
};

export default page;