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

const ppcMarquee = [
    "Pay-Per-Click (PPC) Advertising Services",
    "Pay-Per-Click (PPC) Advertising Services",
    "Pay-Per-Click (PPC) Advertising Services",
    "Pay-Per-Click (PPC) Advertising Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Google Search Ads",
        description:
            "Appear at the top of search results when customers are looking for your products or services. We create highly targeted search campaigns that attract high-intent users, increase visibility, and generate quality leads."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Google Display Advertising",
        description:
            "Expand your brand reach through visually engaging display ads shown across millions of websites, apps, and digital platforms within the Google Display Network. We create targeted display campaigns that build brand awareness and drive customer engagement."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Shopping Ads",
        description:
            "Increase online product sales with optimized shopping campaigns that showcase your products directly in search results with images, pricing, and product information. We help eCommerce businesses attract relevant shoppers and drive more conversions."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "YouTube Advertising",
        description:
            "Capture attention through engaging video advertising on YouTube. We create targeted video campaigns that improve brand awareness, drive website traffic, reach relevant audiences, and increase customer engagement."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Google Local Services Ads",
        description:
            "Reach local customers at the top of Google Search with Google Local Services Ads. Ideal for eligible service-based businesses, these campaigns help generate high-quality enquiries while building trust and improving local lead generation."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Remarketing Campaigns",
        description:
            "Reconnect with visitors who have previously interacted with your website, products, or services. Our remarketing campaigns help you re-engage interested audiences, strengthen brand recall, and improve conversion rates."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Landing Page Optimization",
        description:
            "A successful PPC campaign depends on an effective landing page. We optimize landing pages to improve user experience, communicate your value clearly, encourage user actions, and maximize conversions."
    },
    {
        id: 8,
        icon: "/images/icon.svg",
        title: "Conversion Tracking",
        description:
            "Understand exactly how your advertising budget is performing through accurate conversion tracking and analytics implementation. We help measure important user actions, evaluate campaign effectiveness, and identify opportunities to improve advertising performance."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Business Consultation",
        desc: "We understand your business objectives, products, services, audience, and advertising goals."
    },
    {
        id: "02",
        title: "Market & Competitor Research",
        desc: "Our specialists analyze competitors, customer behavior, search trends, and market opportunities."
    },
    {
        id: "03",
        title: "Keyword Research",
        desc: "We identify high-converting keywords that align with your business goals and customer intent."
    },
    {
        id: "04",
        title: "Campaign Strategy",
        desc: "A customized advertising strategy is developed based on budget, audience targeting, bidding methods, and campaign objectives."
    },
    {
        id: "05",
        title: "Ad Creation",
        desc: "Our team creates compelling ad copy and engaging creatives designed to improve click-through and conversion rates."
    },
    {
        id: "06",
        title: "Campaign Launch",
        desc: "Campaigns are launched with proper audience targeting, conversion tracking, and bid strategies."
    },
    {
        id: "07",
        title: "Performance Monitoring",
        desc: "We continuously monitor impressions, clicks, conversions, and campaign efficiency."
    },
    {
        id: "08",
        title: "Campaign Optimization",
        desc: "Regular optimization includes keyword refinement, bid adjustments, audience improvements, ad testing, and budget allocation."
    },
    {
        id: "09",
        title: "Reporting",
        desc: "Receive detailed reports covering campaign performance, conversions, cost per click, return on ad spend, and actionable recommendations."
    },
    {
        id: "10",
        title: "Scaling Growth",
        desc: "High-performing campaigns are strategically scaled to increase leads, sales, and overall business growth while maintaining efficiency."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is Pay-Per-Click (PPC) advertising?",
        answer: "PPC is an online advertising model where businesses pay only when someone clicks on their advertisement. It enables companies to reach highly targeted audiences and generate measurable results quickly.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Which advertising platforms do you manage?",
        answer: "We manage campaigns across Google Ads, Microsoft Advertising, YouTube Ads, Google Shopping, Google Display Network, Performance Max campaigns, Google Local Services Ads, and other Google advertising solutions.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "How soon can PPC campaigns generate results?",
        answer: "PPC campaigns can begin driving traffic immediately after launch. Performance generally improves over time as campaigns are optimized using real-time data and audience insights.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Do you provide conversion tracking?",
        answer: "Yes. We implement advanced conversion tracking to measure leads, phone calls, purchases, form submissions, and other important customer actions.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Can you optimize my existing PPC campaigns?",
        answer: "Absolutely. We audit existing campaigns, identify opportunities for improvement, reduce wasted ad spend, and optimize performance for better results.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Do you provide monthly reports?",
        answer: "Yes. Every month, you'll receive comprehensive reports covering campaign performance, advertising spend, conversions, ROI, and recommendations for future improvements.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "What is a good budget to start PPC advertising in India?",
        answer: "The ideal PPC budget depends on your industry, competition, and business goals. For most competitive industries, we recommend starting with an advertising budget of ₹15,000–₹30,000 per month to generate meaningful campaign data, optimize performance, and achieve consistent results.",
        defaultOpen: false,
    },
];

const metrics5 = [
    "Impressions",
    "Clicks",
    "Click-Through Rate (CTR)",
    "Cost Per Click (CPC)",
    "Conversion Rate",
    "Cost Per Conversion",
    "Return on Ad Spend (ROAS)",
    "Quality Score",
    "Impression Share",
    "Revenue Generated",
    "Lead Quality",
    "Customer Acquisition Cost (CAC)"
]




export default function PPCadvertising() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={ppcMarquee}
                    text="We are PPC advertising experts focused on maximizing ROI through targeted ad campaigns, strategic bidding, and data-driven optimization to drive quality leads and conversions."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Reach the Right Audience and Maximize ROI with PPC Advertising"} content={<>Get instant visibility, qualified traffic, and measurable results with our Pay-Per-Click (PPC) advertising services. We create data-driven PPC campaigns that connect your business with customers actively searching for your products or services. From strategy and keyword research to ad creation, bid management, and ongoing optimization, we manage every aspect of your PPC campaigns to maximize your return on investment.
<br></br>Whether your goal is lead generation, eCommerce sales, app installs, or brand awareness, our PPC specialists build high-performing campaigns that deliver real business growth.
</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our PPC Advertising Services"} />
                <InnerServiceAbout heading={"Why Choose Our PPC Advertising Services?"} content={<>Our campaigns are designed to generate measurable business outcomes while ensuring every advertising dollar is spent efficiently.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics heading={"Key Metrics We Track"}
                    metrics={metrics5} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Ready to Launch High-Performing PPC Campaigns?"}
                    para={"The right PPC campaign can generate qualified leads within days—not months. Web Anatomy builds data-driven advertising campaigns that are strategically optimized from day one to maximize your advertising budget and improve conversions. Contact us today for a free PPC audit and discover how your current campaigns can be optimized to deliver better results and higher ROI."}
                />
                <Footer />
            </div>
        </>
    )
}