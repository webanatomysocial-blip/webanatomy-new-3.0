import React from 'react';
import { PiSparkleFill } from "react-icons/pi";
import { FaCheck } from "react-icons/fa";
import "@/css/ServiceComponentsCss/keymetric.css";

export default function KeyMetrics({ heading, metrics }) {
    return (
        <div className="keymetric-con">

            {/* Left Container */}
            <div className="heading-keymetric-con">
                <div className="about-icon">
                    <PiSparkleFill size={16} color="#000" />
                </div>

                <h2 className="head-text">{heading}</h2>
            </div>

            {/* Right Container */}
            <div className="list-keymetric-con">
                {metrics.map((item, index) => (
                    <div className="metric-item" key={index}>
                        <FaCheck className="metric-check" />
                        <p className="paragraph-text">{item}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}