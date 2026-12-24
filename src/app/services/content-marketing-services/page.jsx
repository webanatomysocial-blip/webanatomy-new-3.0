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

const cmMarquee = [
    "Content Marketing Services",
    "Content Marketing Services",
    "Content Marketing Services",
    "Content Marketing Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Content Strategy & Planning",
        description:
            "A successful content marketing campaign begins with a clear strategy. We analyze your business, audience, competitors, and industry trends to develop a content roadmap that aligns with your marketing objectives."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "SEO Content Writing",
        description:
            "Create content that ranks well on search engines while providing value to your audience. Our SEO specialists and writers work together to develop search-friendly content that improves visibility and drives qualified traffic"
    },
    {
        id: 3,
        icon: "/images/icon.svg",
        title: "Blog Management",
        description:
            "Consistent blogging helps establish authority and improves organic visibility. We manage your business blog from ideation to publishing with informative, engaging, and SEO-optimized articles."
    },

    {
        id: 4,
        icon: "/images/icon1.svg",
        title: "Website Content Development",
        description:
            "Your website should communicate your value clearly and effectively. We create compelling website content that reflects your brand voice while improving user experience and conversion rates."
    },
    {
        id: 5,
        icon: "/images/icon2.svg",
        title: "Social Media Content",
        description:
            "Keep your audience engaged with platform-specific content that builds awareness and encourages interaction. We create creative captions and content tailored for each social media platform."
    },
    {
        id: 6,
        icon: "/images/icon.svg",
        title: "Email Marketing Content",
        description:
            "Build stronger customer relationships through personalized email campaigns. We write engaging emails that nurture leads, increase customer retention, and improve conversions."
    },
    {
        id: 7,
        icon: "/images/icon.svg",
        title: "Lead Magnet Content",
        description:
            "Generate high-quality leads with valuable downloadable resources designed to educate your audience and encourage conversions."
    },
    {
        id: 8,
        icon: "/images/icon.svg",
        title: "Client Case Studies",
        description:
            "Showcase the real impact of your business with professionally written client case studies. We interview your clients, document measurable results, and create compelling success stories that build credibility, demonstrate your expertise, and help convert prospects into customers."
    },
    {
        id: 9,
        icon: "/images/icon1.svg",
        title: "Content Optimization",
        description:
            "Existing content often needs improvement to stay competitive. We optimize your current content to improve search rankings, readability, engagement, and conversions."
    },


]

const processInfo = [
    {
        id: "01",
        title: "Business Discovery",
        desc: "We begin by understanding your business, target audience, products, services, and marketing goals."
    },
    {
        id: "02",
        title: "Audience Research",
        desc: "We identify customer interests, search intent, and buying behavior to create content that resonates with your ideal audience."
    },
    {
        id: "03",
        title: "Content Strategy",
        desc: "Our team develops a customized content plan based on your business objectives, keyword opportunities, and marketing funnel."
    },
    {
        id: "04",
        title: "Keyword Research",
        desc: "We identify high-value keywords and topic clusters that improve search visibility and support long-term organic growth."
    },
    {
        id: "05",
        title: "Content Creation",
        desc: "Experienced writers develop informative, engaging, and conversion-focused content tailored to your brand voice."
    },
    {
        id: "06",
        title: "SEO Optimization",
        desc: "Every piece of content is optimized using SEO best practices, including keyword placement, metadata, internal linking, and structured formatting."
    },
    {
        id: "07",
        title: "Publishing Support",
        desc: "We assist with content publishing, formatting, and optimization across your website, blog, or digital channels."
    },
    {
        id: "08",
        title: "Performance Monitoring",
        desc: "Content performance is tracked using analytics to evaluate traffic, engagement, rankings, and conversions."
    },
    {
        id: "09",
        title: "Content Refresh",
        desc: "We regularly update high-performing content with new insights, keywords, and improvements to maintain search visibility."
    },
    {
        id: "10",
        title: "Continuous Improvement",
        desc: "Our team continuously refines your content strategy based on performance data, industry trends, and changing customer behavior."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is content marketing?",
        answer: "Content marketing is the process of creating and distributing valuable, relevant, and consistent content to attract, engage, and convert your target audience.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Why is content marketing important?",
        answer: "It improves brand awareness, increases organic traffic, builds customer trust, supports SEO, and generates qualified leads.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Do you create SEO-friendly content?",
        answer: "Yes. Every piece of content is optimized for search engines while maintaining readability and delivering value to your audience.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "How often should I publish content?",
        answer: "The ideal publishing frequency depends on your goals and industry. We develop a customized content calendar based on your marketing strategy.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Can you manage our company blog?",
        answer: "Yes. We handle everything from topic research and content writing to optimization, publishing, and ongoing management.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Do you provide content performance reports?",
        answer: "Yes. We provide detailed reports that measure traffic, rankings, engagement, conversions, and overall content performance.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Do you write content for technical or niche industries?",
        answer: "Yes. We create content for manufacturing, real estate, healthcare, SaaS, fintech, education, engineering, and other specialized industries. Our writers combine in-depth research, SEO best practices, and industry knowledge to produce accurate, engaging, and conversion-focused content.",
        defaultOpen: false,
    },
];

const metrics3 = [
    "Organic Traffic",
    "Keyword Rankings",
    "Page Views",
    "User Engagement",
    "Time on Page",
    "Bounce Rate",
    "Lead Generation",
    "Conversion Rate",
    "Content Shares",
    "Backlinks Earned",
    "Click-Through Rate (CTR)",
    "ROI from Content Marketing"
]




export default function ContentMarketing() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={cmMarquee}
                    text="We are content marketing experts focused on creating valuable, engaging, and strategic content that strengthens your brand, attracts the right audience, and drives business growth."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Transform Your Content into a Powerful Growth Engine"} content={<>Content is more than just words—it's the foundation of your digital presence. Our Content Marketing services help businesses attract the right audience, build trust, improve search engine rankings, and convert visitors into loyal customers through strategic, high-quality content.
                    <br></br>From content planning and SEO copywriting to blog management and lead-generation assets, we create content that educates, engages, and delivers measurable business results. Whether you're building brand awareness or driving conversions, our content strategies are tailored to your business goals.
                </>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Content Marketing Services"} />
                <InnerServiceAbout heading={"Why Choose Our Content Marketing Services?"} content={<>Effective content marketing combines creativity, strategy, and data. Our team develops content that not only attracts visitors but also guides them through every stage of the customer journey.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics heading={"Key Metrics We Track"}
                    metrics={metrics3} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Let's Build a Content Strategy That Delivers Results"}
                    para={"Great content doesn't just fill a blog—it builds authority, earns backlinks, improves SEO, and generates qualified leads long after it's published. Web Anatomy creates strategic, SEO-driven content that supports your business goals, strengthens your brand, and drives measurable growth. Contact us today to build a content marketing strategy that delivers long-term results."}
                />
                <Footer />
            </div>
        </>
    )
}