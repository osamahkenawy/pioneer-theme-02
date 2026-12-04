import React from 'react';
import Header1 from '../Components/Header/Header1';
import Footer1 from '../Components/Footer/Footer1';
import BookingProvider from '../Components/Booking/BookingContext';
import FloatingContact from '../Components/Booking/FloatingContact';

const DefalultLayout = ({ children }) => {
    return (
        <BookingProvider>
            <div className='main-page-area'>
                <Header1></Header1>
                {children}
                <Footer1></Footer1>
            </div>
            <FloatingContact />
        </BookingProvider>
    );
};

export default DefalultLayout;
