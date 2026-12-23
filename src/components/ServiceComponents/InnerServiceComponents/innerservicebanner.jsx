
import TextScroll from '@/components/ServiceComponents/InnerServiceComponents/textscroll.jsx'
import React from 'react';
import { HiArrowDown } from "react-icons/hi2";
import "@/css/ServiceComponentsCss/InnerService/InnerServiceBanner.css";



export default function InnerServiceBanner() {
        return (
                <div className="banner-video">

                        <video className="inner-service-banner" src="/videos/innerservicevideos/innerservicebanner.mp4"
                                autoPlay
                                loop
                                muted
                                playsInline></video>
                        <div className="banner-heading">
                                <TextScroll />
                                <p className="banner-para">We are UI/UX design experts focused on the user experience by<br></br> incorporating research and user-centric innovations.</p>
                                <div className="banner-icon">
                                        <HiArrowDown className="arrow-icon"/>
                                </div>
                        </div>
                </div>

        );
}