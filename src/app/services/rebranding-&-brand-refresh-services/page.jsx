import InnerServiceBanner from '@/components/ServiceComponents/InnerServiceComponents/innerservicebanner.jsx';
import InnerServiceAbout from '@/components/ServiceComponents/InnerServiceComponents/innerserviceabout.jsx';
import InnerServiceServices from '@/components/ServiceComponents/InnerServiceComponents/innerserviceservices.jsx';
import OurProcess from "@/components/HomeComponents/OurProcess";
import InnerServiceFaq from '@/components/ServiceComponents/InnerServiceComponents/innerserviceFaq.jsx';
import MultiImagesCTA from "@/components/MultiImagesCTA";
import KeyMetrics from "@/components/ServiceComponents/keymetric.jsx";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/css/ServiceComponentsCss/InnerService/socialMediaPage.css";

const rbMarquee = [
    "Rebranding & Brand Refresh Services",
    "Rebranding & Brand Refresh Services",
    "Rebranding & Brand Refresh Services",
    "Rebranding & Brand Refresh Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Brand Assessment & Audit",
        description:
            "We evaluate your existing brand identity, customer perception, market positioning, and competitor landscape to identify opportunities for improvement."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Brand Strategy Refresh",
        description:
            "We refine your brand strategy to align with your current business vision, evolving customer expectations, market changes, and future goals."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Logo Redesign",
        description:
            "We modernize your logo while preserving the recognizable elements that customers trust, creating a fresh and relevant brand appearance."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Visual Identity Refresh",
        description:
            "We refresh your visual identity with updated colors, typography, iconography, graphic elements, and design styles to keep your brand relevant and recognizable."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Brand Messaging & Voice",
        description:
            "We develop a consistent communication framework that reflects your business goals, strengthens your brand identity, and connects with your target audience."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Marketing Asset Refresh",
        description:
            "We redesign your marketing materials and customer touchpoints to ensure they consistently reflect your updated brand identity."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Website & Digital Brand Refresh",
        description:
            "We align your website and digital presence with your refreshed brand identity through updated designs, graphics, templates, and mobile optimization."
    },
    {
        id: 8,
        icon: "/images/icon3.svg",
        title: "Brand Guidelines Update",
        description:
            "We update your brand guidelines with clear standards for logo usage, colors, typography, graphic styles, and digital assets to maintain consistency across every platform."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Brand Discovery",
        desc: "We begin by understanding your business goals, current challenges, audience, and long-term vision."
    },
    {
        id: "02",
        title: "Research & Analysis",
        desc: "Our team analyzes competitors, industry trends, customer expectations, and your current brand performance."
    },
    {
        id: "03",
        title: "Strategy Development",
        desc: "We define your refreshed positioning, messaging, and visual direction based on research and business objectives."
    },
    {
        id: "04",
        title: "Creative Development",
        desc: "Our designers create updated branding concepts that reflect your new identity while maintaining brand recognition where appropriate."
    },
    {
        id: "05",
        title: "Brand Validation",
        desc: "We review concepts with stakeholders, gather feedback, and refine the identity to ensure it aligns with your vision."
    },
    {
        id: "06",
        title: "Asset Creation",
        desc: "We redesign marketing materials, digital assets, and supporting brand elements to ensure consistency."
    },
    {
        id: "07",
        title: "Brand Launch",
        desc: "We help implement your refreshed brand across websites, social media, marketing campaigns, internal communications, and customer touchpoints."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is the difference between rebranding and a brand refresh?",
        answer: "A brand refresh updates selected elements such as your logo, colors, typography, or messaging while retaining your existing identity. A rebrand is a more comprehensive transformation that may include a new positioning, visual identity, messaging, and overall brand strategy.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "How do I know if my business needs a rebrand?",
        answer: "If your brand no longer reflects your business, struggles to connect with your audience, looks outdated, or no longer differentiates you from competitors, it may be time for a rebrand.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Will I lose my existing brand recognition?",
        answer: "Not necessarily. Our approach preserves the strongest and most recognizable aspects of your brand while modernizing and strengthening its overall identity.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Do you provide brand guidelines after the rebrand?",
        answer: "Yes. We deliver a comprehensive brand guidelines document to ensure consistent use of your refreshed identity across all platforms and marketing materials.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Can you redesign our website as part of the rebrand?",
        answer: "Absolutely. We can align your website, social media, marketing assets, presentations, and other digital touchpoints with your updated brand identity.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "How long does a rebranding project take?",
        answer: "The timeline depends on the scope of the project. A simple brand refresh may take a few weeks, while a complete rebranding project involving strategy, design, and implementation typically requires more time.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Will a rebrand affect our SEO rankings?",
        answer: "A poorly executed rebrand can temporarily affect SEO, particularly if URLs, website structure, or content changes. Web Anatomy plans every rebranding project with SEO in mind by preserving valuable rankings through proper URL mapping, 301 redirects, metadata updates, structured content migration, and technical SEO best practices to minimize any impact on your search visibility.",
        defaultOpen: false,
    }
];

const metrics7 = [
    "Brand Audit",
    "Market & Competitor Research",
    "Brand Strategy",
    "Logo Refresh or Redesign",
    "Visual Identity System",
    "Brand Messaging Framework",
    "Marketing Asset Design",
    "Website Branding Recommendations",
    "Brand Guidelines Document",
    "Launch Support"
];




export default function Rebranding() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={rbMarquee}
                    text="We create dynamic motion graphics and video identities that bring your brand to life, enhance engagement, and leave a lasting impression."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Reinvent Your Brand for the Future"} content={<>As businesses evolve, so should their brand. Whether you're expanding into new markets, modernizing your identity, or repositioning your business, our Rebranding & Brand Refresh services help you create a stronger, more relevant brand that resonates with today's audience.
We combine strategic thinking, creative design, and market insights to transform your brand while preserving the trust and recognition you've already built. From visual identity updates to complete brand transformations, we ensure every change supports your business goals and strengthens your market position.

</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Rebranding & Brand Refresh Services"} />
                <InnerServiceAbout heading={"Why Choose Our Rebranding Services?"} content={<>Rebranding is more than changing a logo—it's about creating a stronger connection with your audience and positioning your business for future growth.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics heading={"What's Included in Our Rebranding Package?"}
                    metrics={metrics7} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Refresh Your Brand. Strengthen Your Future."}
                    para={"Your brand should reflect who you are today—not who you were when you started. Web Anatomy helps businesses evolve their identity thoughtfully, protecting the trust, recognition, and value they've already built while positioning them for future growth. Whether you need a subtle brand refresh or a complete transformation, contact us today to build a stronger, more relevant brand that supports your next stage of success."}
                />
                <Footer />
            </div>
        </>
    )
}