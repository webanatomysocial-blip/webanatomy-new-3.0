import InnerServiceBanner from '@/components/ServiceComponents/InnerServiceComponents/innerservicebanner.jsx';
import InnerServiceAbout from '@/components/ServiceComponents/InnerServiceComponents/innerserviceabout.jsx';
import InnerServiceServices from '@/components/ServiceComponents/InnerServiceComponents/innerserviceservices.jsx';
import OurProcess from "@/components/HomeComponents/OurProcess";
import InnerServiceFaq from '@/components/ServiceComponents/InnerServiceComponents/innerserviceFaq.jsx';
import MultiImagesCTA from "@/components/MultiImagesCTA";
import KeyMetrics from "@/components/ServiceComponents/keymetric.jsx"
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/css/ServiceComponentsCss/InnerService/socialMediaPage.css";

const performanceMarquee = [
    "Performance Marketing Services",
    "Performance Marketing Services",
    "Performance Marketing Services",
    "Performance Marketing Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Google Ads Management",
        description:
            "Reach customers actively searching for your products and services through highly targeted Google Search, Display, Shopping, Performance Max, and YouTube advertising campaigns."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Landing Page Optimization",
        description:
            "Advertising success depends on more than clicks. We optimize landing pages to improve user experience, reduce bounce rates, and increase conversion rates."
    },

    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "LinkedIn Advertising",
        description:
            "Reach business decision-makers with highly targeted LinkedIn advertising. Perfect for B2B companies looking to generate qualified leads and build professional brand awareness."
    },
    {
        id: 4,
        icon: "/images/icon1.svg",
        title: "WhatsApp Business Ads",
        description:
            "Reach customers directly on India's most-used messaging platform with Click-to-WhatsApp campaigns. We create highly targeted WhatsApp ad campaigns that encourage instant conversations, improve lead quality, and shorten the customer journey by connecting prospects directly with your sales team."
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
        title: "Conversion Tracking & Analytics",
        description:
            "Accurate tracking is essential for performance marketing. We configure analytics tools to measure every important customer action and provide valuable campaign insights."
    },

]

const processInfo = [
    {
        id: "01",
        title: "Business Discovery",
        desc: "We understand your business objectives, target audience, competitors, and current digital presence."
    },
    {
        id: "02",
        title: " Market Research",
        desc: "Our team analyzes customer behavior, competitor campaigns, keywords, and industry trends to identify growth opportunities."
    },
    {
        id: "03",
        title: "Campaign Strategy",
        desc: "We create a customized advertising strategy based on your business goals, budget, and target audience."
    },
    {
        id: "04",
        title: "Audience Targeting",
        desc: "Advanced audience segmentation ensures your ads reach the most relevant users across different platforms."
    },
    {
        id: "05",
        title: "Creative Development",
        desc: "We develop compelling ad creatives, persuasive copy, and engaging visuals designed to improve click-through and conversion rates."
    },
    {
        id: "06",
        title: "Campaign Launch",
        desc: "Campaigns are launched with properly configured tracking, bidding strategies, and audience targeting."
    },
    {
        id: "07",
        title: "Performance Monitoring",
        desc: "We continuously monitor campaign performance, identifying opportunities to improve efficiency and results."
    },
    {
        id: "08",
        title: "Optimization",
        desc: "Regular optimization includes bid adjustments, audience refinement, creative testing, keyword improvements, and budget allocation."
    },
    {
        id: "09",
        title: "Reporting",
        desc: "Receive comprehensive monthly reports covering impressions, clicks, conversions, cost per lead, ROAS, and actionable recommendations."
    },
    {
        id: "10",
        title: "Growth Scaling",
        desc: "Once campaigns consistently perform well, we scale budgets strategically to maximize growth while maintaining efficiency."
    },

]
const FAQ_DATA = [
    {
        id: 1,
        question: "What is performance marketing?",
        answer: "Performance marketing is a digital advertising approach where campaigns are optimized based on measurable outcomes such as leads, sales, clicks, or conversions rather than impressions alone.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Which platforms do you manage?",
        answer: "We manage campaigns across Google Ads, Meta (Facebook & Instagram), LinkedIn, YouTube, Google Display Network, WhatsApp Business Ads, and other leading advertising platforms.",
        defaultOpen: true, // always open on load / refresh as requested
    },
    {
        id: 3,
        question: "How long does it take to see results?",
        answer: "While some campaigns generate results within days, meaningful optimization and consistent performance generally develop over the first few weeks as data is collected and campaigns are refined.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Do you provide campaign reports?",
        answer: "Yes. We provide detailed reports with performance metrics, campaign insights, optimization updates, and recommendations for continuous improvement.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Can you manage paid social media campaigns?",
        answer: "Yes. We create, monitor, and optimize paid advertising campaigns to improve reach, engagement, and lead generation.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Can you work with my existing campaigns?",
        answer: "Absolutely. We can audit, optimize, and scale your current advertising campaigns to improve efficiency and return on investment.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "How do you measure success?",
        answer: "Success is measured through key performance indicators such as conversions, cost per acquisition, return on ad spend, lead quality, revenue, and overall campaign profitability.",
        defaultOpen: false,
    },
    {
        id: 8,
        question: "Do you run campaigns in regional Indian languages?",
        answer: "Yes. We create ad copy and creatives in Hindi, Telugu, Tamil, and other regional Indian languages to help businesses effectively reach vernacular audiences and improve campaign engagement.",
        defaultOpen: false,
    },
];

const metrics1 = [
  "Impressions",
  "Reach",
"Clicks",
"Click-Through Rate (CTR)",
"Cost Per Click (CPC)",
"Cost Per Lead (CPL)",
"Conversion Rate",
"Return on Ad Spend (ROAS)",
"Customer Acquisition Cost (CAC)",
"Revenue Generated"


]




export default function PerformanceMarketing() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={performanceMarquee}
                    text="We are performance marketing experts focused on driving measurable business growth through data-driven strategies, targeted campaigns, and continuous optimization."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Drive Measurable Growth with Data-Driven Performance Marketing"} content={"Accelerate your business growth with performance marketing strategies focused on measurable outcomes. Our performance marketing services help businesses generate qualified leads, increase online sales, maximize return on ad spend (ROAS), and improve customer acquisition across multiple digital channels. Every campaign is built using data, audience insights, continuous optimization, and performance tracking to deliver real business results. Whether your objective is lead generation, eCommerce sales, app downloads, or brand visibility, our experts create customized campaigns that align with your business goals and budget. "} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Performance Marketing Services"} />
                <InnerServiceAbout heading={"Why Choose Our Performance Marketing Services?"} content={<>We don't just run ads—we build full-funnel strategies that guide customers from their first click to becoming qualified leads or paying customers.
                    <br></br>Every campaign includes accurate conversion tracking, so you always know exactly which ads, keywords, and audiences are delivering results.
                    Our monthly reports are easy to understand, explaining what changed, why it changed, and what actions we'll take next to improve performance.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />

                <KeyMetrics  heading={"Key Metrics We Track"}
            metrics={metrics1}/>
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Ready to Grow Your Business?"}
                    para={"Stop spending on ads that don't convert. Web Anatomy builds performance marketing campaigns around your business goals—not vanity metrics. Our team helps you generate qualified leads, increase sales, and maximize your advertising budget with data-driven strategies that deliver measurable results. Contact us today for a free performance marketing audit and discover where your ad budget can be optimized for better ROI."}
                />
                <Footer />
            </div>
        </>
    )
}