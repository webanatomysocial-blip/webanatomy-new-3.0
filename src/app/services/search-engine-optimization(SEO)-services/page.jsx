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

const seoMarquee = [
    "Search Engine Optimization (SEO) Services",
    "Search Engine Optimization (SEO) Services",
    "Search Engine Optimization (SEO) Services",
    "Search Engine Optimization (SEO) Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "SEO Audit & Website Analysis",
        description:
            "Every successful SEO campaign begins with a comprehensive website audit. We evaluate your website's technical health, content quality, keyword performance, user experience, and competitor landscape to identify opportunities for improvement."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Keyword Research & Strategy",
        description:
            "Finding the right keywords is the foundation of long-term SEO success. We research high-value search terms based on search intent, competition, and business relevance to build an effective optimization strategy."
    },
 {
        id: 3,
        icon: "/images/icon.svg",
        title: "AI Search Optimization (GEO)",
        description:
            "Web Anatomy helps your business stay visible across Google, ChatGPT, Perplexity, and other AI-powered search platforms. Through AI Search Optimization (GEO), structured data, and conversational content, we improve your brand's discoverability and prepare it for the future of search."
    },
    
    {
        id: 4,
        icon: "/images/icon1.svg",
        title: "Technical SEO",
        description:
            "A technically optimized website performs better in search engines and provides a better user experience. We resolve technical issues that affect crawling, indexing, and overall website performance."
    },
    {
        id: 5,
        icon: "/images/icon2.svg",
        title: "Meta Advertising",
        description:
            "Generate quality leads and increase conversions using Facebook and Instagram advertising. We create audience-focused campaigns designed to reach potential customers at every stage of the buying journey."
    },
    {
        id: 6,
        icon: "/images/icon.svg",
        title: "Content SEO",
        description:
            "Quality content helps attract, engage, and convert your audience. We create SEO-optimized content that answers user queries, targets relevant keywords, and supports your business objectives"
    },
    {
        id: 7,
        icon: "/images/icon.svg",
        title: "Off-Page SEO & Link Building",
        description:
            "Authority is an important ranking factor. We strengthen your website's credibility through ethical link-building strategies and digital outreach."
    },
    {
        id: 8,
        icon: "/images/icon.svg",
        title: "Local SEO",
        description:
            "Increase your visibility in location-based searches and connect with customers in your service area. Our Local SEO strategies help businesses appear in local search results and map listings."
    },
    {
        id: 9,
        icon: "/images/icon1.svg",
        title: "On-Page SEO",
        description:
            "We optimize every important element of your website to improve search visibility and user experience while helping search engines understand your content"
    },


]

const processInfo = [
    {
        id: "01",
        title: "Website Audit",
        desc: "We analyze your website to identify technical issues, content gaps, and optimization opportunities."
    },
    {
        id: "02",
        title: "Business & Competitor Research",
        desc: "We study your industry, competitors, and target audience to build a strong SEO strategy."
    },
    {
        id: "03",
        title: "Keyword Research",
        desc: "Our team identifies high-value keywords based on search intent and business objectives."
    },
    {
        id: "04",
        title: "SEO Strategy Development",
        desc: "We develop a customized roadmap that aligns with your goals and prioritizes activities with the highest impact."
    },
    {
        id: "05",
        title: "On-Page Optimization",
        desc: "We optimize website pages, metadata, headings, content, images, and internal links."
    },
    {
        id: "06",
        title: "Technical Improvements",
        desc: "We improve website speed, mobile usability, crawlability, structured data, and indexing."
    },
    {
        id: "07",
        title: "Content Development",
        desc: "Our content specialists create optimized pages and blog articles that answer customer questions and strengthen topical authority."
    },
    {
        id: "08",
        title: "Authority Building",
        desc: "We implement ethical off-page SEO strategies to increase domain authority and strengthen your backlink profile."
    },
    {
        id: "09",
        title: "Performance Monitoring",
        desc: "We continuously monitor keyword rankings, traffic, conversions, and website health."
    },
    {
        id: "10",
        title: "Reporting & Continuous Optimization",
        desc: "Monthly reports provide complete visibility into campaign performance, with ongoing refinements based on analytics and search trends."
    },

]
const FAQ_DATA = [
    {
        id: 1,
        question: "What is Search Engine Optimization (SEO)?",
        answer: "SEO is the process of improving a website's visibility in organic search results by optimizing its content, technical performance, user experience, and authority.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "How long does SEO take to show results?",
        answer: "SEO is a long-term strategy. While improvements can often be seen within a few months, sustainable growth depends on your industry, competition, and website condition.",
        defaultOpen: true, // always open on load / refresh as requested
    },
    {
        id: 3,
        question: "Do you provide Local SEO services?",
        answer: "Yes. We help businesses improve their visibility in local search results through Google Business Profile optimization, local keyword targeting, citations, and location-specific SEO strategies.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Can you optimize eCommerce websites?",
        answer: "Absolutely. We optimize online stores by improving product pages, category pages, site architecture, internal linking, and technical performance to increase organic sales.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Do you provide monthly SEO reports?",
        answer: "Yes. Every month, we share detailed reports covering rankings, traffic, conversions, technical improvements, completed tasks, and future recommendations.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Is SEO better than paid advertising?",
        answer: "SEO and paid advertising work best together. SEO provides long-term organic growth, while paid campaigns generate immediate visibility. A balanced digital marketing strategy often includes both.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Do you offer SEO services for multilingual websites?",
        answer: "Yes. We optimize websites targeting multiple languages, including Hindi, Telugu, Tamil, and other regional languages, helping businesses reach wider Indian audiences through localized keyword research, multilingual content optimization, and technical SEO best practices.",
        defaultOpen: false,
    },
    {
        id: 8,
        question: "Can you help my business rank in Hyderabad local searches?",
        answer: "Absolutely. We specialize in Local SEO for Hyderabad businesses, including Google Business Profile optimization, local citation building, location-specific keyword targeting, review management, and map ranking strategies to improve visibility in local search results.",
        defaultOpen: false,
    },
];

const metrics2 = [
    "Organic Traffic",
    "Keyword Rankings",
    "Search Visibility",
    "Click-Through Rate (CTR)",
    "Bounce Rate",
    "Conversion Rate",
    "Domain Authority",
    "Referring Domains",
    "Core Web Vitals",
    "Indexed Pages",
    "Organic Leads",
    "Revenue from Organic Search"
]




export default function PerformanceMarketing() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={seoMarquee}
                    text="We are SEO experts focused on improving online visibility and search engine rankings through strategic optimization, quality content, and data-driven techniques."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Increase Your Organic Visibility with Strategic SEO Services"} content={<>Your customers are searching online every day—make sure they find your business before your competitors. Our Search Engine Optimization (SEO) services help improve your website's visibility, attract high-intent organic traffic, and generate sustainable business growth.
<br></br>We combine technical expertise, strategic content, keyword research, and authority-building techniques to improve your search engine rankings and drive qualified visitors who are ready to engage with your business. Whether you're a startup, local business, enterprise, or eCommerce brand, we create customized SEO strategies designed around your goals.
</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our SEO Services"} />
                <InnerServiceAbout heading={"Why Choose Our SEO Services?"} content={<>Our SEO strategies focus on measurable business outcomes rather than rankings alone. We prioritize sustainable growth through ethical optimization techniques, continuous optimization, and transparent reporting.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics  heading={"Key Metrics We Track"}
                            metrics={metrics2}/>
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Ready to Grow Your Organic Traffic?"}
                    para={"Your competitors are already investing in SEO. Every day without an optimized website is organic traffic and potential leads going to them instead of your business. Web Anatomy's SEO specialists will audit your current search performance, identify your biggest growth opportunities, and build a customized SEO strategy that delivers sustainable long-term results. Contact us today for a free SEO audit and start growing your organic visibility."}
                />
                <Footer />
            </div>
        </>
    )
}