import React from 'react';
import { PiSparkleFill } from 'react-icons/pi';
import "@/css/ServiceComponentsCss/InnerService/innerserviceservices.css"
// import icon0 from "@/assets/images/Services/icon.svg";
// import icon1 from "@/assets/images/Services/icon1.svg";
// import icon2 from "@/assets/images/Services/icon2.svg";
// import icon3 from "@/assets/images/Services/icon3.svg";
// const servicesData = [
//   {
//     id: 1,
//     icon: "src/assets/images/Services/icon3.svg",
//     title: "Social Media Strategy",
//     description:
//       "We develop a customized social media strategy based on your business goals, target audience, competitors, and industry trends. Every campaign is designed to maximize reach, engagement, and conversions."
//   },
//   {
//     id: 2,
//     icon: "src/assets/images/Services/icon2.svg",
//     title: "Profile Optimization",
//     description:
//       "Your social media profiles are often the first impression of your brand. We optimize every element, including bios, profile images, highlights, and business information, to ensure consistency and professionalism."
//   },
//   {
//     id: 3,
//     icon: "src/assets/images/Services/icon1.svg",
//     title: "Content Planning",
//     description:
//       "A successful social media presence starts with a well-organized content plan. We create monthly content calendars that align with your marketing objectives, seasonal events, and campaign schedules."
//   },
//   {
//     id: 4,
//     icon: icon1,
//     title: "Creative Content Creation",
//     description:
//       "Our team produces engaging graphics, videos, reels, carousels, and promotional content that capture attention, encourage audience interaction, and maintain your brand identity."
//   },
//   {
//     id: 5,
//     icon: "src/assets/images/Services/icon.svg",
//     title: "Community Management",
//     description:
//       "We monitor comments, messages, and customer interactions to build stronger relationships with your audience while maintaining a positive brand reputation."
//   },
//   {
//     id: 6,
//     icon: "src/assets/images/Services/icon.svg",
//     title: "Influencer & Creator Collaboration",
//     description:
//       "We identify and coordinate with relevant micro and macro influencers in your industry to amplify your brand reach, improve credibility, and build authentic audience trust through strategic creator partnerships."
//   },
//   {
//     id: 7,
//     icon: "src/assets/images/Services/icon.svg",
//     title: "Social Media Advertising Support",
//     description:
//       "Whether you're promoting products or generating leads, we create and optimize paid social campaigns that reach the right audience and deliver measurable results."
//   },
//   {
//     id: 8,
//     icon: "src/assets/images/Services/icon.svg",
//     title: "Posting & Scheduling",
//     description:
//       "We publish your content at the most effective times using professional scheduling tools to maintain consistency across all social media platforms."
//   },
//   {
//     id: 9,
//     icon: "src/assets/images/Services/icon.svg",
//     title: "Performance Tracking & Reporting",
//     description:
//       "Receive detailed reports covering engagement, reach, follower growth, impressions, clicks, and campaign performance, along with actionable recommendations for continuous improvement."
//   },
// ]
export default function InnerServiceServices({servicesData}) {
  return (
    <div className="services-con">
      <div className="service-subtitle">
        <PiSparkleFill color="#FFDD00" size={18} className="rotating-star" style={{ marginRight: '8px' }} />
        Our Social Media Management Services
      </div>
      <div className="services-grid">

        {/* MAP THROUGH THE FILTERED ARRAY */}

        {servicesData.map((service) => (

          <div className="service-card" key={service.id}>

            <div className="service-icon">
              <img src={service.icon} />
            </div>
            <div className="card-info">
              <h3 className="sub-heading-white-thick">{service.title}</h3>

              <p className="sub-paragraph-text-white">{service.description}</p>
            </div>
          </div>

        ))}

      </div>
    </div>

  )
}