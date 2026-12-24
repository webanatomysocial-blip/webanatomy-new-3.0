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

const mbMarquee = [
    "Motion Branding & Video Identity Services",
    "Motion Branding & Video Identity Services",
    "Motion Branding & Video Identity Services",
    "Motion Branding & Video Identity Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Logo Animation",
        description:
            "We transform static logos into engaging animated identities that capture attention and strengthen brand recall."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Brand Video Intro & Outro",
        description:
            "We create professionally designed intro and outro animations to maintain a consistent brand identity across all your video content."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Motion Graphics Design",
        description:
            "We communicate ideas effectively through visually engaging motion graphics that simplify complex information and increase audience engagement."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Social Media Motion Content",
        description:
            "We create engaging animated content specifically designed for social media platforms to increase audience interaction and brand visibility."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "LinkedIn Video Ads",
        description:
            "We design professional LinkedIn video advertisements that help B2B businesses engage decision-makers, strengthen brand awareness, and generate qualified leads."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Animated Brand Assets",
        description:
            "We create reusable branded motion assets that maintain a consistent animated identity across your marketing materials."
    },
    {
        id: 7,
        icon: "/images/icon2.svg",
        title: "Corporate Video Branding",
        description:
            "We enhance your business videos with professionally branded motion elements that reflect your visual identity and maintain consistency."
    },
    {
        id: 8,
        icon: "/images/icon3.svg",
        title: "Event & Presentation Motion Design",
        description:
            "We create high-quality animated visuals for conferences, webinars, product launches, and corporate presentations."
    },
    {
        id: 9,
        icon: "/images/icon.svg",
        title: "Video Identity Guidelines",
        description:
            "We develop comprehensive motion branding guidelines to ensure consistency across every video your business produces."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Brand Discovery",
        desc: "We begin by understanding your brand identity, business objectives, target audience, and visual style."
    },
    {
        id: "02",
        title: "Creative Direction",
        desc: "Our designers establish the animation style, visual language, timing, and storytelling approach."
    },
    {
        id: "03",
        title: "Storyboarding",
        desc: "Every animation is planned through detailed storyboards that define movement, transitions, and key visual moments."
    },
    {
        id: "04",
        title: "Design & Animation",
        desc: "Our motion designers create high-quality animations using industry-leading software while ensuring consistency with your brand identity."
    },
    {
        id: "05",
        title: "Sound Design",
        desc: "Where required, we add sound effects and background music that complement the animation and enhance the viewing experience."
    },
    {
        id: "06",
        title: "Review & Refinement",
        desc: "Animations are refined based on your feedback to ensure they align perfectly with your brand expectations."
    },
    {
        id: "07",
        title: "Final Delivery",
        desc: "We deliver optimized files in multiple formats suitable for websites, social media, presentations, advertising, and broadcast."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "What is motion branding?",
        answer: "Motion branding is the use of animation and motion graphics to extend your visual identity beyond static designs. It includes animated logos, branded video intros, motion graphics, transitions, and other animated brand assets.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "Why should my business invest in motion branding?",
        answer: "Motion branding helps your business stand out, improves brand recognition, increases audience engagement, and creates a more memorable experience across digital platforms.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Can you animate my existing logo?",
        answer: "Yes. We can transform your existing logo into a professional animated version while maintaining your established brand identity.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "What file formats will my animated logo be delivered in?",
        answer: "We deliver animated logo files in MP4, MOV, GIF, and where applicable, Lottie JSON format. Every file is optimized for websites, social media, presentations, digital advertising, and other platforms based on your requirements.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Can motion branding be used on social media?",
        answer: "Absolutely. Motion branding is ideal for Instagram, Facebook, LinkedIn, YouTube, TikTok, and other digital platforms, helping create a consistent and engaging brand presence.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Do you create custom animations?",
        answer: "Yes. Every animation is designed specifically for your business, ensuring it aligns with your brand personality, communication style, and marketing goals.",
        defaultOpen: false,
    }
];

const metrics6 = [
    "Animated Logo",
    "Video Intro",
    "Video Outro",
    "Lower Third Templates",
    "Transition Effects",
    "Animated Icons",
    "Social Media Motion Templates",
    "Presentation Animations",
    "Title Sequences",
    "Motion Backgrounds",
    "End Screens",
    "Brand Animation Guidelines"
];




export default function PPCadvertising() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={mbMarquee}
                    text="We create dynamic motion graphics and video identities that bring your brand to life, enhance engagement, and leave a lasting impression."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Bring Your Brand to Life with Dynamic Motion Branding"} content={<>A strong brand doesn't stop at a logo—it moves, interacts, and leaves a lasting impression. Our Motion Branding & Video Identity services help businesses create dynamic visual experiences that enhance brand recognition across digital platforms. From animated logos and branded video intros to motion graphics and social media animations, we develop engaging visual assets that make your brand memorable.
Whether you're creating marketing campaigns, corporate videos, presentations, or social media content, our motion branding solutions ensure your brand remains consistent, professional, and visually impactful.
</>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Motion Branding & Video Identity Services"} />
                <InnerServiceAbout heading={"Why Choose Our Motion Branding Services?"} content={<>Motion branding helps businesses create stronger emotional connections, improve brand recall, and deliver more engaging digital experiences.</>} />
                <OurProcess processSteps={processInfo} showImages={false} />
                <KeyMetrics heading={"Motion Branding Assets We Deliver"}
                    metrics={metrics6} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Make Every Frame Represent Your Brand"}
                    para={"Video content consistently generates higher engagement than static visuals, and branded motion graphics help your business stay memorable across every platform. Web Anatomy transforms static logos into dynamic brand experiences with animated logos, branded intros, social media animations, LinkedIn video ads, and custom motion graphics. Contact us today to bring your brand to life with motion that captures attention and leaves a lasting impression."}
                />
                <Footer />
            </div>
        </>
    )
}