import React from 'react';
import { PiSparkleFill } from 'react-icons/pi';
import "@/css/ServiceComponentsCss/InnerService/innerserviceservices.css";

export default function InnerServiceServices({ servicesData = [], subtitle }) {
    return (
        <div className="services-con">

            <div className="service-subtitle">
                <PiSparkleFill
                    color="#FFDD00"
                    size={18}
                    className="rotating-star"
                    style={{ marginRight: '8px' }}
                />

                {subtitle}
            </div>

            <div className="services-grid">

                {servicesData.map((service) => (
                    <div className="service-card" key={service.id}>

                        <div className="service-icon">
                            <img src={service.icon} alt={service.title} />
                        </div>

                        <div className="card-info">
                            <h3 className="sub-heading-white-thick">
                                {service.title}
                            </h3>

                            <p className="sub-paragraph-text-white">
                                {service.description}
                            </p>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}