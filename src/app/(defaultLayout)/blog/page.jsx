import FeaturedArticles from '@/app/Components/Booking/FeaturedArticles';
import BreadCumb from '@/app/Components/Common/BreadCumb';
import React from 'react';

export const metadata = { title: 'Car care tips' };

const page = () => {
    return (
        <div>
             <BreadCumb
                bgImg="/assets/img/pioneer/page-banner.webp"
                Title="Blog"
            ></BreadCumb>  
            <FeaturedArticles showAllLink={false} />             
        </div>
    );
};

export default page;