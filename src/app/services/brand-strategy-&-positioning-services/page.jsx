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

const bsMarquee = [
    "Brand Strategy & Positioning Services",
    "Brand Strategy & Positioning Services",
    "Brand Strategy & Positioning Services",
    "Brand Strategy & Positioning Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Brand Discovery",
        description:
            "We conduct in-depth discovery sessions to understand your business, goals, customers, competitors, and industry landscape."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Brand Positioning Strategy",
        description:
            "We position your business clearly in the minds of customers with a unique value proposition that highlights what makes your brand different."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Brand Purpose, Vision & Mission",
        description:
            "We define the purpose, vision, mission, and core values that shape your business and inspire both customers and employees."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Target Audience & Buyer Personas",
        description:
            "We develop detailed customer personas based on research and behavioral insights to create relevant marketing strategies and stronger customer relationships."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Brand Messaging Framework",
        description:
            "We create a consistent brand voice that reflects your personality and communicates your value effectively across every touchpoint."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Competitive Brand Analysis",
        description:
            "We evaluate competitors to identify market opportunities, gaps, and positioning strategies that help your brand stand apart."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Brand Architecture",
        description:
            "We develop a structured brand architecture for businesses with multiple products, services, or business units to improve clarity and consistency."
    },
    {
        id: 8,
        icon: "/images/icon3.svg",
        title: "Brand Growth Strategy",
        description:
            "We create long-term brand growth roadmaps that align your branding efforts with marketing objectives and overall business goals."
    }
];
const processInfo = [
    {
        id: "01",
        title: "Discovery & Research",
        desc: "We begin by understanding your business, market, competitors, and customers."
    },
    {
        id: "02",
        title: "Market Analysis",
        desc: "Our team researches industry trends, customer expectations, and competitive positioning."
    },
    {
        id: "03",
        title: "Audience Definition",
        desc: "We identify your ideal customers and develop detailed buyer personas."
    },
    {
        id: "04",
        title: "Positioning Development",
        desc: "We define your unique market position, value proposition, and competitive advantage."
    },
    {
        id: "05",
        title: "Messaging Creation",
        desc: "Our strategists craft clear, compelling messaging that reflects your brand identity and resonates with your audience."
    },
    {
        id: "06",
        title: "Strategic Framework",
        desc: "We combine positioning, messaging, audience insights, and business objectives into a comprehensive brand strategy."
    },
    {
        id: "07",
        title: "Implementation Roadmap",
        desc: "We develop a practical action plan to help your team apply the strategy consistently across marketing, sales, and customer experience."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is brand strategy?",
        answer: "Brand strategy is a long-term plan that defines how your business is positioned, perceived, and communicated to your target audience. It guides your messaging, marketing, and overall customer experience.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "What is brand positioning?",
        answer: "Brand positioning is the process of defining how your business is perceived in comparison to competitors. It focuses on communicating your unique value and creating a distinct place in the market.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Why is brand strategy important?",
        answer: "A strong brand strategy improves consistency, strengthens customer trust, supports marketing efforts, and helps your business stand out in a competitive marketplace.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Who needs brand strategy services?",
        answer: "Brand strategy is valuable for startups, growing businesses, established companies, and organizations planning a rebrand, market expansion, or new product launch.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Will I receive a documented strategy?",
        answer: "Yes. We deliver a comprehensive brand strategy document that includes positioning, messaging, audience insights, implementation recommendations, and practical action plans.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Can you help implement the strategy?",
        answer: "Absolutely. We can support implementation through brand identity design, website development, content marketing, digital marketing, advertising, and ongoing brand management.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Is brand strategy only for large businesses?",
        answer: "No. Brand strategy is just as valuable for startups and small businesses. Defining your positioning early helps you stand out from competitors, avoid costly rebranding later, and ensure every marketing effort supports a clear and consistent business direction.",
        defaultOpen: false,
    }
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




export default function BrandStrategy() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={bsMarquee}
                    text="We build effective brand strategies that define your unique positioning, strengthen market presence, and connect your brand with the right audience."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Build a Brand That Inspires Trust, Stands Out, and Drives Business Growth"} content={<>A successful brand is more than a logo or a tagline—it's the perception people have of your business. Our Brand Strategy & Positioning services help you define your purpose, identify your unique value, and create a clear market position that differentiates your business from competitors.
We work closely with startups, growing businesses, and established enterprises to develop strategic brand foundations that guide every marketing initiative, customer interaction, and business decision. From defining your brand identity to crafting compelling messaging, we help build brands that connect with the right audience and achieve long-term success.
</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Brand Strategy & Positioning Services"} />
                <InnerServiceAbout heading={"Why Choose Our Brand Strategy Services?"} content={<>Our approach combines research, creativity, and business strategy to build brands that are memorable, trusted, and positioned for sustainable growth
</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                {/* <KeyMetrics heading={"Key Metrics We Track"}
                    metrics={metrics4} /> */}
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Position Your Brand for Long-Term Success"}
                    para={"A business without a clear brand position competes on price. A business with a strong brand position earns trust before the first conversation. Web Anatomy helps you define what makes your business different, communicate it effectively, and build a brand that supports sustainable long-term growth. Contact us today to develop a brand strategy that sets your business apart and gives customers a compelling reason to choose you."}
                />
                <Footer />
            </div>
        </>
    )
}