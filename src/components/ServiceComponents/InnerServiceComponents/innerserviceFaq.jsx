
"use client";

import React, { useState } from "react";
import "@/css/ServiceComponentsCss/InnerService/innerserviceFaq.css";
import { PiSparkleFill } from "react-icons/pi";

export default function InnerServiceFaq({ faqdata = [] }) {

    // Find the FAQ that should be open initially
    const [openIds, setOpenIds] = useState(() => {
        const initialOpen = faqdata.find((faq) => faq.defaultOpen);

        return initialOpen ? { [initialOpen.id]: true } : {};
    });

    // Toggle FAQ
    const toggleFaq = (id) => {
        setOpenIds((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    return (
        <section className="service-faq-section">
            <div className="service-faq-container">

                {/* Header Section */}
                <div className="Service-Faq-header">

                    <div
                        className="service-about-icon"
                        style={{ paddingTop: "10px" }}
                    >
                        <PiSparkleFill size={16} color="#000" />
                    </div>

                    <h2 className="head-text">
                        Frequently asked questions
                    </h2>

                </div>

                {/* FAQ Cards Grid */}
                <div className="service-faq-grid">

                    {faqdata.map((faq) => {

                        const isOpen = !!openIds[faq.id];

                        return (
                            <div
                                key={faq.id}
                                className={`faq-card ${isOpen ? "is-open" : ""}`}
                                onClick={() => toggleFaq(faq.id)}
                            >

                                {/* Text Wrapper */}
                                <div className="service-faq-text-container">

                                    <p className="service-faq-question-text">
                                        {faq.question}
                                    </p>

                                    <p className="service-faq-answer-text">
                                        {faq.answer}
                                    </p>

                                </div>

                                {/* Plus / Minus Button */}
                                <div className="service-faq-icon-btn">

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="faq-svg-icon"
                                    >
                                        {isOpen ? (
                                            <line
                                                x1="5"
                                                y1="12"
                                                x2="19"
                                                y2="12"
                                            />
                                        ) : (
                                            <>
                                                <line
                                                    x1="12"
                                                    y1="5"
                                                    x2="12"
                                                    y2="19"
                                                />
                                                <line
                                                    x1="5"
                                                    y1="12"
                                                    x2="19"
                                                    y2="12"
                                                />
                                            </>
                                        )}
                                    </svg>

                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}