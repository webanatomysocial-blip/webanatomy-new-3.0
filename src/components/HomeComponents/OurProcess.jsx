
"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PiSparkleFill } from "react-icons/pi";

import '../../css/HomeComponentsCss/OurProcess.css';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function OurProcess({ processSteps, showImages = true }) {

    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;

        if (!section || !track) return;

        const mm = gsap.matchMedia();

        mm.add("(min-width: 769px)", () => {

            const getScrollAmount = () => {
                return -(track.scrollWidth - window.innerWidth + 150);
            };

            gsap.to(track, {
                x: getScrollAmount,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${Math.abs(getScrollAmount())}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                }
            });

        });

        return () => {
            mm.revert();
        };

    }, [processSteps, showImages]);

    return (
        <div className="our-process-pin-wrapper">

            <section className="our-process-section" ref={sectionRef}>

                <div className="op-track-wrapper">

                    <div className="op-track" ref={trackRef}>

                        <div className="op-header-container">

                            <div className="op-header-top">
                                <PiSparkleFill size={14}
                                    style={{ marginRight: '6px' }} />
                                How We Work
                            </div>

                            <div className="op-header-bottom">
                                <h2 className="head-text">Our Process</h2>
                            </div>

                        </div>

                        {processSteps?.map((step) => (

                            <div className="op-card" key={step.id}>

                                <div className="op-card-number">
                                    {step.id}
                                </div>

                                <h3 className="sub-big-heading op-card-title">
                                    {step.title}
                                </h3>

                                {showImages && (
                                    <div
                                        className="op-card-image-wrapper"
                                        style={{
                                            display: showImages ? "flex" : "none"
                                        }}
                                    >
                                        <img
                                            src={step.imgUrl?.src || step.imgUrl}
                                            alt={step.title}
                                            className="op-card-image"
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                <p className="sub-para-text op-card-desc">
                                    {step.desc}
                                </p>

                            </div>

                        ))}

                    </div>
                </div>
            </section>
        </div>
    );
}
