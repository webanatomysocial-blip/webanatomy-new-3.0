import InnerServiceBanner from '@/components/ServiceComponents/InnerServiceComponents/innerservicebanner.jsx';
import InnerServiceAbout from '@/components/ServiceComponents/InnerServiceComponents/innerserviceabout.jsx';
import InnerServiceServices from '@/components/ServiceComponents/InnerServiceComponents/innerserviceservices.jsx';
import OurProcess from "@/components/HomeComponents/OurProcess";
import InnerServiceFaq from '@/components/ServiceComponents/InnerServiceComponents/innerserviceFaq.jsx';
import MultiImagesCTA from "@/components/MultiImagesCTA";
// import KeyMetrics from "@/components/ServiceComponents/keymetric.jsx";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/css/ServiceComponentsCss/InnerService/socialMediaPage.css";

const viMarquee = [
    "Visual Identity & Brand Guidelines Services",
    "Visual Identity & Brand Guidelines Services",
    "Visual Identity & Brand Guidelines Services",
    "Visual Identity & Brand Guidelines Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Brand Identity Development",
        description:
            "We create a complete visual identity that reflects your company's mission, values, personality, and market positioning."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Logo Usage Guidelines",
        description:
            "Maintain the integrity of your logo across all applications with detailed usage standards."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Brand Color Palette",
        description:
            "We define a professional color system that enhances recognition and ensures consistency across every communication channel."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Typography Guidelines",
        description:
            "Typography plays a key role in creating a recognizable brand identity. We establish font systems that improve readability and maintain consistency."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Visual Elements & Graphic Style",
        description:
            "Create a distinctive brand appearance with supporting visual elements that reinforce your identity."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Brand Asset Design",
        description:
            "We design essential branded materials that maintain a consistent visual identity across customer interactions."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Digital Brand Guidelines",
        description:
            "Ensure consistency across websites, social media, email marketing, and digital advertising with platform-specific design standards."
    },
    {
        id: 8,
        icon: "/images/icon3.svg",
        title: "Brand Guidelines Document",
        description:
            "Receive a professionally designed brand manual that serves as a complete reference for your internal team, designers, developers, printers, and marketing partners."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Brand Discovery",
        desc: "We understand your business, target audience, competitors, and long-term brand vision."
    },
    {
        id: "02",
        title: "Research & Analysis",
        desc: "Our team studies industry trends, customer expectations, and competitive positioning to identify opportunities for differentiation."
    },
    {
        id: "03",
        title: "Creative Direction",
        desc: "We establish a visual direction that reflects your brand personality and business objectives."
    },
    {
        id: "04",
        title: "Identity Design",
        desc: "Our designers create the core visual identity, including colors, typography, graphics, and supporting brand assets."
    },
    {
        id: "05",
        title: "Brand System Development",
        desc: "We organize every visual element into a structured design system that can be applied consistently across all platforms."
    },
    {
        id: "06",
        title: "Brand Guidelines Creation",
        desc: "A detailed brand guideline document is developed to standardize the use of every visual component."
    },
    {
        id: "07",
        title: "Asset Delivery",
        desc: "All brand assets and guidelines are delivered in print-ready and digital formats for immediate implementation."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is a visual identity?",
        answer: "A visual identity is the collection of design elements—such as logos, colors, typography, imagery, and graphics—that represent your brand and create a consistent visual experience.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Why are brand guidelines important?",
        answer: "Brand guidelines ensure that everyone uses your brand assets consistently, helping maintain professionalism, strengthen recognition, and protect your brand identity.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "What does a brand guidelines document include?",
        answer: "It typically includes logo usage rules, color specifications, typography, graphic elements, imagery style, branding applications, and design standards for both digital and print materials.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Can you create a visual identity for a new business?",
        answer: "Yes. We develop complete brand identity systems for startups as well as established businesses looking to refresh or reposition their brand.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Do you provide editable design files?",
        answer: "Yes. We deliver high-resolution assets and editable source files, along with a comprehensive brand guidelines document.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Can you redesign our existing brand identity?",
        answer: "Absolutely. We can modernize your current visual identity while preserving the elements that contribute to your brand recognition.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Do you deliver brand guidelines as a digital document?",
        answer: "Yes. We provide a professionally designed Brand Guidelines PDF that your team, designers, developers, printers, and marketing partners can use as a complete reference. We can also provide an editable version for internal use if required.",
        defaultOpen: false,
    },
];

// const metrics4 = [
//     "Marketing Qualified Leads (MQLs)",
//     "Sales Qualified Leads (SQLs)",
//     "Email Open Rate",
//     "Click-Through Rate (CTR)",
//     "Lead-to-Customer Conversion Rate",
//     "Customer Acquisition Cost (CAC)",
//     "Customer Lifetime Value (CLV)",
//     "Revenue Generated",
//     "Workflow Completion Rate",
//     "Marketing ROI",
//     "Customer Retention Rate",
//     "Sales Cycle Length"
// ]




export default function MarketingAutomation() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={viMarquee}
                    text="We are visual identity experts focused on building consistent, recognizable brand experiences through cohesive design elements, color systems, typography, and comprehensive brand guidelines."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Build a Strong, Consistent, and Memorable Brand Identity."} content={<>A successful brand is recognized not only by its logo but also by the consistent visual experience it creates across every customer touchpoint. Our Visual Identity & Brand Guidelines services help businesses establish a cohesive brand identity that communicates professionalism, builds trust, and strengthens brand recognition.
<br></br>From color palettes and typography to logo usage and marketing assets, we develop comprehensive brand guidelines that ensure your business maintains a consistent and impactful visual presence across digital and print platforms.

</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Visual Identity & Brand Guidelines Services"} />
                <InnerServiceAbout heading={"Why Choose Our Visual Identity Services?"} content={<>A strong visual identity creates consistency, builds credibility, and strengthens customer trust. Our branding experts combine strategy and creativity to develop identity systems that support long-term business growth.
</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                {/* <KeyMetrics heading={"Key Metrics We Track"}
                    metrics={metrics4} /> */}
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Create a Brand That Leaves a Lasting Impression"}
                    para={"Your brand is only as strong as its consistency. Web Anatomy creates visual identity systems and comprehensive brand guidelines that ensure every logo, color, font, graphic, and design element is used correctly across every platform. Contact us today to build a professional, consistent, and memorable brand identity that strengthens customer trust and supports your business growth."}
                />
                <Footer />
            </div>
        </>
    )
}