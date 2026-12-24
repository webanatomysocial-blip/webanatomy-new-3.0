export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Web Anatomy | Web Design & Digital Solutions",
  description:
    "Learn about Web Anatomy, experts in web development, UI/UX design, branding, SEO, and digital marketing, helping businesses build impactful digital experiences.",
};

import AboutBanner from "@/components/AboutComponents/AboutBanner";
import WhoWeAre from "@/components/AboutComponents/WhoWeAre";
import KnowUs from "@/components/AboutComponents/KnowUs";
import BuiltForFocus from "@/components/AboutComponents/BuiltForFocus";
import WhatWeCapture from "@/components/AboutComponents/WhatWeCapture";
import ClientsRecognition from "@/components/AboutComponents/ClientsRecognition";
import FoundersVision from "@/components/AboutComponents/FoundersVision";
import MeetTheTeam from "@/components/AboutComponents/MeetTheTeam";
import FaqSection from "@/components/AboutComponents/FaqSection";
import GloballyConnected from "@/components/AboutComponents/GloballyConnected";
import MultiImagesCTA from "@/components/MultiImagesCTA";

import "@/css/AboutComponentsCss/AboutBanner.css";
import "@/css/AboutComponentsCss/WhoWeAre.css";
import "@/css/AboutComponentsCss/KnowUs.css";
import "@/css/AboutComponentsCss/BuiltForFocus.css";
import "@/css/AboutComponentsCss/WhatWeCapture.css";
import "@/css/AboutComponentsCss/ClientsRecognition.css";
import "@/css/AboutComponentsCss/FounderVision.css";
import "@/css/AboutComponentsCss/MeetTheTeam.css";
import "@/css/AboutComponentsCss/FaqSection.css";
import "@/css/AboutComponentsCss/GloballyConnected.css";
const FAQ_DATA = [
  {
    id: 1,
    question: "What services does Web Anatomy offer?",
    answer: "We offer product engineering, experience design, brand identity and digital marketing, everything a business needs to build, grow and be taken seriously in the digital world.",
    defaultOpen: false,
  },
  {
    id: 2,
    question: "How long does a typical project take?",
    answer: "It depends on the scope. A website typically takes 6 to 10 weeks. A full SaaS product or web application can take anywhere from 12 to 20 weeks. We always define timelines clearly before any work begins.",
    defaultOpen: true, // always open on load / refresh as requested
  },
  {
    id: 3,
    question: "Do you work with startups and small businesses?",
    answer: "We work with businesses at every stage, from early-stage startups building their first product to established companies scaling their digital presence. What matters to us is ambition, not size.",
    defaultOpen: false,
  },
  {
    id: 4,
    question: "Which platforms do you manage for social media and marketing?",
    answer: "We manage campaigns and content across Google, Meta, Instagram, LinkedIn and beyond, always as part of a unified strategy built around your specific business goals.",
    defaultOpen: false,
  },
  {
    id: 5,
    question: "How do you measure performance?",
    answer: "Every engagement is tied to real business outcomes, traffic, leads, conversion rates and revenue. We report clearly and consistently, so you always know exactly what the work is delivering.",
    defaultOpen: false,
  },
  {
    id: 6,
    question: "Can Web Anatomy customise a strategy for my business?",
    answer: "Every client we work with gets a strategy built specifically for them. We do not apply templates; we ask the right questions first and build from there.",
    defaultOpen: false,
  },
];
export default function AboutPage() {
    return (
        <>
            <AboutBanner />
            <WhoWeAre />
            <KnowUs />
            <BuiltForFocus />
            <WhatWeCapture />
            <ClientsRecognition 
              tag="✦ Clients & Recognition" 
              title="Businesses That Trust Web Anatomy to Get It Right." 
              statNum="100+"
            />
            <FoundersVision />
            {/* <MeetTheTeam /> */}
            <FaqSection faqdata={FAQ_DATA}/>
            <GloballyConnected />
            <MultiImagesCTA showtext={true} />
        </>
    );
}

