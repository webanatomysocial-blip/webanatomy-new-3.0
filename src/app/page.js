export const metadata = {
  alternates: { canonical: "/" },
  title: "Best Digital Marketing company in Hyderabad | Web Anatomy",
  description:
    "Web Anatomy is a leading B2B digital marketing & transformation company in India. We help startups, IT & SaaS companies with SEO, UI/UX, rebranding & app development",
};

import HomeBanner from "@/components/HomeComponents/HomeBanner";
import VideoBanner from "@/components/HomeComponents/VideoBanner";
import TextFadeSection from "@/components/HomeComponents/TextFadeSection";
import OurProcess from "@/components/HomeComponents/OurProcess";
import OurPerspective from "@/components/HomeComponents/OurPerspective";
import FeaturesSection from "@/components/HomeComponents/FeaturesSection";
import WhatWeDo from "@/components/HomeComponents/WhatWeDo";
import VideoTestimonials from "@/components/HomeComponents/VideoTestimonials";
import IntegrationsSection from "@/components/HomeComponents/IntegrationsSection";
import ClientsImg from "@/components/Clients-img";
import OurServices from "@/components/OurServices";
import CaseStudyCard from "@/components/CaseStudyCard";
import MultiImagesCTA from "@/components/MultiImagesCTA";
import { worksMetadata } from "@/works/metadata";
import { PiSparkleFill } from "react-icons/pi";
import "@/css/CaseStudiesSection.css";  
import BlogsSection from "@/components/BlogComponents/BlogsSection";

import ClientsRecognition from "@/components/AboutComponents/ClientsRecognition";
import image1 from '@/assets/images/OurProcess/1.png';
import image2 from '@/assets/images/OurProcess/2.png';
import image3 from '@/assets/images/OurProcess/3.png';
import image4 from '@/assets/images/OurProcess/4.png';

const processData = [
    {
        id: "01",
        title: "Discover & Question",
        desc: "Every project begins with the right questions. We understand your business and identify what needs to be solved.",
        imgUrl: image1
    },
    {
        id: "02",
        title: "Strategise & Design",
        desc: "We define the strategy and design the experience based on your users and goals.",
        imgUrl: image2
    },
    {
        id: "03",
        title: "Build & Engineer",
        desc: "Our engineering team brings the design to life with precision and care.",
        imgUrl: image3
    },
    {
        id: "04",
        title: "Launch & Grow",
        desc: "We track performance and continuously improve your digital product.",
        imgUrl: image4
    }
];

export default function Home() {
  // Reverse the array to get descending order and take only the first 4
  const recentWorks = [...worksMetadata]
    .filter((work) => !work.hideInPortfolio)
    .reverse()
    .slice(0, 4);

  return (
    <>
      <HomeBanner />
      <VideoBanner />
      <TextFadeSection />
    
      <section className="case-studies-section">
        <div className="case-studies-header">
          <h2 className="head-text" >Case Studies</h2>
          <div className="case-studies-highlights">
             <PiSparkleFill size={16} color="#000" /> Highlights
          </div>
        </div>
        <div className="case-studies-grid">
          {recentWorks.map((work) => (
            <CaseStudyCard 
              key={work.id} 
              study={{
                title: work.title,
                subtitle: work.category,
                image: work.image,
                imageAlt: work.title,
                id: work.id
              }} 
            />
          ))}
        </div>
      </section>
      <OurServices />

      <OurProcess processSteps={processData} />
      <OurPerspective />
      <FeaturesSection />
      <WhatWeDo />
      <VideoTestimonials />
     
       <ClientsRecognition 
                    tag="✦ Clients & Recognition" 
                    title="Businesses That Trust Web Anatomy to Get It Right." 
                    statNum="100+"
                  />

      <IntegrationsSection />
       <ClientsImg />
      {/* <ClientTestimonials /> */}
      <BlogsSection limit={3} />
      
      <MultiImagesCTA />
    </>
  );
}

