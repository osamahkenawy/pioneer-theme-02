import BreadCumb from '@/app/Components/Common/BreadCumb';
import Contact from '@/app/Components/Contact/Contact';
import React from 'react';

export const metadata = { title: 'Contact us' };

const page = () => {
    return (
        <div>
            <BreadCumb
                bgImg="/assets/img/pioneer/page-banner.webp"
                Title="Contact"
            ></BreadCumb> 
            <Contact></Contact>             
        </div>
    );
};

export default page;