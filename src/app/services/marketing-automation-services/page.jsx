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

const maMarquee = [
    "Marketing Automation Services",
    "Marketing Automation Services",
    "Marketing Automation Services",
    "Marketing Automation Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Marketing Automation Strategy",
        description:
            "Every successful automation journey begins with a well-defined strategy. We analyze your business goals, customer journey, and sales process to design automation workflows that improve engagement and maximize conversions."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "CRM Integration",
        description:
            "Connect your marketing and sales activities through seamless CRM integration. We ensure customer data flows efficiently across platforms, enabling better communication, tracking, and decision-making."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Lead Capture & Lead Management",
        description:
            "Convert website visitors into qualified leads using automated lead capture systems that organize and distribute leads efficiently. We streamline lead collection, qualification, assignment, and tracking to improve your sales process."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Email Marketing Automation",
        description:
            "Deliver personalized emails automatically based on customer behavior and engagement. Automated email sequences help build trust, nurture leads, strengthen customer relationships, and move prospects through the sales funnel."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "WhatsApp Automation",
        description:
            "Reach customers instantly through automated WhatsApp conversations. We set up WhatsApp Business automation to streamline lead follow-ups, appointment reminders, order updates, customer support, and conversational marketing."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Customer Journey Automation",
        description:
            "Create personalized customer experiences with automated workflows that guide users from their first interaction to becoming loyal customers. We automate onboarding, product education, upselling, cross-selling, and retention campaigns."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Workflow Automation",
        description:
            "Reduce manual work by automating repetitive marketing and sales tasks. Our workflows improve productivity, streamline business operations, and ensure consistent communication across every customer touchpoint."
    },
    {
        id: 8,
        icon: "/images/icon.svg",
        title: "Lead Scoring & Segmentation",
        description:
            "Not every lead is ready to buy immediately. We build intelligent lead scoring systems that identify high-intent prospects and segment audiences based on behavior, demographics, purchase intent, and customer lifecycle."
    },
    {
        id: 9,
        icon: "/images/icon1.svg",
        title: "Analytics & Performance Tracking",
        description:
            "Measure the effectiveness of every automation workflow with comprehensive analytics and reporting. We monitor lead growth, engagement, conversions, sales performance, and marketing ROI to continuously improve campaign results."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Business Discovery",
        desc: "We begin by understanding your marketing goals, sales process, and customer lifecycle."
    },
    {
        id: "02",
        title: "Customer Journey Mapping",
        desc: "Our team maps every customer touchpoint to identify automation opportunities."
    },
    {
        id: "03",
        title: "Platform Selection",
        desc: "We recommend the most suitable automation and CRM platform based on your business requirements and budget."
    },
    {
        id: "04",
        title: "Workflow Design",
        desc: "Automation workflows are designed to streamline lead management, customer communication, and sales activities."
    },
    {
        id: "05",
        title: "CRM & Tool Integration",
        desc: "We integrate your CRM, website, forms, email marketing platform, and third-party applications into one connected ecosystem."
    },
    {
        id: "06",
        title: "Automation Setup",
        desc: "Our specialists configure workflows, triggers, email sequences, lead scoring, and audience segmentation."
    },
    {
        id: "07",
        title: "Testing & Quality Assurance",
        desc: "Every automation is thoroughly tested to ensure workflows perform accurately and provide a seamless customer experience."
    },
    {
        id: "08",
        title: "Campaign Launch",
        desc: "Automation workflows are deployed with real-time tracking and monitoring."
    },
    {
        id: "09",
        title: "Performance Monitoring",
        desc: "We continuously analyze campaign performance, customer engagement, and conversion metrics."
    },
    {
        id: "10",
        title: "Optimization & Scaling",
        desc: "Based on performance insights, we refine workflows, improve automation logic, and scale successful campaigns to support long-term growth."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is marketing automation?",
        answer: "Marketing automation uses software to automate repetitive marketing activities such as email campaigns, lead nurturing, customer segmentation, workflow management, and campaign tracking, helping businesses improve efficiency and customer engagement.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Which marketing automation platforms do you support?",
        answer: "We work with leading platforms including HubSpot, Zoho CRM, Salesforce, ActiveCampaign, Mailchimp, Klaviyo, Brevo, Pipedrive, Microsoft Dynamics 365, Make, and Zapier.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Can marketing automation integrate with my CRM?",
        answer: "Yes. We integrate your marketing automation platform with your CRM to synchronize customer data, automate lead management, and improve collaboration between marketing and sales teams.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Is marketing automation suitable for small businesses?",
        answer: "Absolutely. Marketing automation helps businesses of all sizes save time, improve customer communication, and scale their marketing efforts without increasing manual workload.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "How do you measure success?",
        answer: "We track lead generation, conversion rates, workflow performance, customer engagement, email metrics, sales pipeline performance, and overall marketing ROI.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Do you provide ongoing optimization?",
        answer: "Yes. We continuously monitor workflows, analyze campaign performance, optimize automation sequences, and refine customer journeys to improve long-term results.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "Can marketing automation work for small businesses?",
        answer: "Yes. Even with a small team, marketing automation helps you respond to leads faster, stay consistent with follow-ups, nurture prospects automatically, and run marketing campaigns more efficiently without increasing manual effort. It enables small businesses to scale while keeping operations streamlined.",
        defaultOpen: false,
    },
];

const metrics4 = [
    "Marketing Qualified Leads (MQLs)",
    "Sales Qualified Leads (SQLs)",
    "Email Open Rate",
    "Click-Through Rate (CTR)",
    "Lead-to-Customer Conversion Rate",
    "Customer Acquisition Cost (CAC)",
    "Customer Lifetime Value (CLV)",
    "Revenue Generated",
    "Workflow Completion Rate",
    "Marketing ROI",
    "Customer Retention Rate",
    "Sales Cycle Length"
]




export default function MarketingAutomation() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={maMarquee}
                    text="We are marketing automation experts focused on streamlining workflows, nurturing customer relationships, and driving business growth through intelligent, data-driven automation."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Automate Your Marketing. Nurture More Leads. Drive More Revenue."} content={<>Growing your business requires more than generating leads—it requires nurturing them at the right time with the right message. Our Marketing Automation services help businesses streamline marketing processes, improve customer engagement, and increase conversions through intelligent, automated workflows.
<br></br>From lead capture and email automation to CRM integration and customer journey optimization, we create automated marketing systems that save time, improve efficiency, and deliver measurable business results.
</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Marketing Automation Services"} />
                <InnerServiceAbout heading={"Why Choose Our Marketing Automation Services?"} content={<>Our automation solutions are designed to help businesses work smarter—not harder. By connecting your marketing, sales, and customer communication into a single streamlined system, we improve efficiency and deliver better customer experiences.
</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics heading={"Key Metrics We Track"}
                    metrics={metrics4} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Ready to Automate Your Business Growth?"}
                    para={"Your best lead is the one you follow up with fastest. Web Anatomy builds marketing automation systems that respond in minutes—not days—so you never lose a prospect to a slower competitor. Contact us today for a free marketing automation audit and discover where your business is losing leads and how automation can help you convert more customers."}
                />
                <Footer />
            </div>
        </>
    )
}