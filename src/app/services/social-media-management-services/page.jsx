
import InnerServiceBanner from '@/components/ServiceComponents/InnerServiceComponents/innerservicebanner.jsx';
import InnerServiceAbout from '@/components/ServiceComponents/InnerServiceComponents/innerserviceabout.jsx';
import InnerServiceServices from '@/components/ServiceComponents/InnerServiceComponents/innerserviceservices.jsx';
import OurProcess from "@/components/HomeComponents/OurProcess";
import InnerServiceFaq from '@/components/ServiceComponents/InnerServiceComponents/innerserviceFaq.jsx';
import MultiImagesCTA from "@/components/MultiImagesCTA";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/css/ServiceComponentsCss/InnerService/socialMediaPage.css";

const socialMediaMarquee = [
    "Social Media Management Services",
    "Social Media Management Services",
    "Social Media Management Services",
    "Social Media Management Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Social Media Strategy",
        description:
            "We develop a customized social media strategy based on your business goals, target audience, competitors, and industry trends. Every campaign is designed to maximize reach, engagement, and conversions."
    },
    {
        id: 2,
        icon: "/images/icon2.svg",
        title: "Profile Optimization",
        description:
            "Your social media profiles are often the first impression of your brand. We optimize every element, including bios, profile images, highlights, and business information, to ensure consistency and professionalism."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Content Planning",
        description:
            "A successful social media presence starts with a well-organized content plan. We create monthly content calendars that align with your marketing objectives, seasonal events, and campaign schedules."
    },
    {
        id: 4,
        icon: "/images/icon1.svg",
        title: "Creative Content Creation",
        description:
            "Our team produces engaging graphics, videos, reels, carousels, and promotional content that capture attention, encourage audience interaction, and maintain your brand identity."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Community Management",
        description:
            "We monitor comments, messages, and customer interactions to build stronger relationships with your audience while maintaining a positive brand reputation."
    },
    {
        id: 6,
        icon: "/images/icon.svg",
        title: "Posting & Scheduling",
        description:
            "We publish your content at the most effective times using professional scheduling tools to maintain consistency across all social media platforms."
    },
    {
        id: 7,
        icon: "/images/icon.svg",
        title: "Social Media Advertising Support",
        description:
            "Whether you're promoting products or generating leads, we create and optimize paid social campaigns that reach the right audience and deliver measurable results."
    },
    {
        id: 8,
        icon: "/images/icon.svg",
        title: "Influencer & Creator Collaboration",
        description:
            "We identify and coordinate with relevant micro and macro influencers in your industry to amplify your brand reach, improve credibility, and build authentic audience trust through strategic creator partnerships."
    },
    {
        id: 9,
        icon: "/images/icon.svg",
        title: "Performance Tracking & Reporting",
        description:
            "Receive detailed reports covering engagement, reach, follower growth, impressions, clicks, and campaign performance, along with actionable recommendations for continuous improvement."
    },
]

const processInfo = [
    {
        id: "01",
        title: "Business Discovery",
        desc: "We begin by understanding your business, goals, target audience, competitors, and current social media presence."
    },
    {
        id: "02",
        title: "Goal Setting",
        desc: "Clear and measurable marketing objectives are established to guide every campaign."
    },
    {
        id: "03",
        title: "Audience Research",
        desc: "We identify your ideal customers and analyze their interests, behaviors, and preferred social media platforms."
    },
    {
        id: "04",
        title: "Strategy Development",
        desc: "Our team creates a comprehensive content and engagement strategy aligned with your business objectives."
    },
    {
        id: "05",
        title: "Content Creation",
        desc: "Our designers and content specialists produce high-quality graphics, videos, captions, and multimedia content tailored to your audience."
    },
    {
        id: "06",
        title: "Community Engagement",
        desc: "We actively manage comments, messages, and customer interactions to strengthen relationships and improve brand trust."
    },
    {
        id: "07",
        title: "Performance Monitoring",
        desc: "Campaign performance is tracked continuously using platform analytics and detailed performance insights."
    },
    {
        id: "08",
        title: "Optimization",
        desc: "Based on performance data, we refine content strategies, posting schedules, and campaigns to improve engagement and conversions."
    },
    {
        id: "09",
        title: "Monthly Reporting",
        desc: "Receive transparent monthly reports with key performance metrics, campaign insights, and recommendations for future growth."
    },

]
const FAQ_DATA = [
    {
        id: 1,
        question: "Why does my business need social media management?",
        answer: "Professional social media management helps increase brand visibility, engage customers, generate leads, and build long-term trust with your audience",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Which social media platforms do you manage?",
        answer: "We manage Instagram, Facebook, LinkedIn, X, YouTube, Pinterest, and other platforms based on your business requirements.",
        defaultOpen: true, // always open on load / refresh as requested
    },
    {
        id: 3,
        question: "How often will you post content?",
        answer: "Posting frequency depends on your selected package and marketing goals. We create a customized publishing schedule for every client.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Do you create the content?",
        answer: "Yes. We handle content planning, copywriting, graphic design, video creation, and scheduling.",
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
        question: "How do you measure success?",
        answer: "We evaluate performance using key metrics such as reach, engagement, impressions, follower growth, website traffic, leads, and return on investment.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Do you manage social media for B2B companies?",
        answer: "Yes. We create platform-specific social media strategies for B2B businesses, with a strong focus on LinkedIn marketing, thought leadership content, industry engagement, and lead generation.",
        defaultOpen: false,
    },
    {
        id: 8,
        question: "What industries do you work with?",
        answer: "We manage social media for businesses across manufacturing, real estate, healthcare, education, retail, technology, hospitality, professional services, and many other industries.",
        defaultOpen: false,
    },
];
export default function socialmedia() {
    return (
        <div className="smm-page">
            <Header />
            <InnerServiceBanner
    video="/videos/innerservicevideos/innerservicebanner.mp4"
    marquee={socialMediaMarquee}
    text="We are UI/UX design experts focused on the user experience by incorporating research and user-centric innovations."
    showArrow={true}
/>
            <InnerServiceAbout heading={"Grow Your Brand with Strategic Social Media Management"} content={"Build meaningful connections with your audience through professionally managed social media campaigns. Our social media management services help businesses strengthen their online presence, increase engagement, generate qualified leads, and create lasting customer relationships. From planning and content creation to community management and performance reporting, we handle every aspect of your social media marketing so you can focus on growing your business."} />
            <InnerServiceServices servicesData={servicesInfo} subtitle="Our Social Media Management Services" />
            <OurProcess processSteps={processInfo} showImages={false} />
            <InnerServiceFaq faqdata={FAQ_DATA} />
            <MultiImagesCTA
                showtext={false}
                heading={"Ready to Grow Your Social Presence?"}
                para={"Ready to build a social media presence that actually converts? Web Anatomy's team manages everything from strategy and creative content to community management, paid campaigns, and performance reporting, so you can focus on running your business. Contact us today for a free social media audit and discover how we can help your brand build, engage, and grow online."}
            />
            <Footer />
        </div>
    );
}

