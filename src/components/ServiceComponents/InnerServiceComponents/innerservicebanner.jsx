import TextScroll from '@/components/ServiceComponents/InnerServiceComponents/textscroll.jsx';
import React from 'react';
import { HiArrowDown } from "react-icons/hi2";
import "@/css/ServiceComponentsCss/InnerService/InnerServiceBanner.css";

export default function InnerServiceBanner({
    video,
    text,
    marquee,
    showArrow = true
}) {
    return (
        <div className="banner-video">

            <video
                className="inner-service-banner"
                src={video}
                autoPlay
                loop
                muted
                playsInline
            />

            <div className="banner-heading">

                <TextScroll marquee={marquee} />

                <p className="banner-para">
                    {text}
                </p>

                {showArrow && (
                    <div className="banner-icon">
                        <HiArrowDown className="arrow-icon" />
                    </div>
                )}

            </div>
        </div>
    );
}