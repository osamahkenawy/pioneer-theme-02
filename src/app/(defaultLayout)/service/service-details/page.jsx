import BreadCumb from '@/app/Components/Common/BreadCumb';
import ServiceDetails from '@/app/Components/ServiceDetails/ServiceDetails';
import React from 'react';

const page = () => {
    return (
        <div>
            <BreadCumb
                bgImg="/assets/img/pioneer/page-banner.webp"
                Title="Service Details"
            ></BreadCumb> 
            <ServiceDetails></ServiceDetails>             
        </div>
    );
};

export default page;