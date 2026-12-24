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

const ldMarquee = [
    "Logo Design Services",
    "Logo Design Services",
    "Logo Design Services",
    "Logo Design Services",
];



const servicesInfo = [
    {
        id: 1,
        icon: "/images/icon3.svg",
        title: "Custom Logo Design",
        description:
            "Every business is unique, and your logo should be too. We design original logos tailored to your brand, industry, and target audience without using generic templates."
    },
    {
        id: 2,
        icon: "/images/icon.svg",
        title: "Brand Identity Design",
        description:
            "A logo is the foundation of your brand identity. We create cohesive visual elements that ensure consistency across all customer touchpoints."
    },
    {
        id: 3,
        icon: "/images/icon1.svg",
        title: "Logo Redesign",
        description:
            "Refresh your existing logo while preserving your brand recognition. We modernize outdated designs to align with current design trends and evolving business goals."
    },
    {
        id: 4,
        icon: "/images/icon2.svg",
        title: "Logo Variations",
        description:
            "We provide multiple logo formats suitable for different platforms and marketing materials."
    },
    {
        id: 5,
        icon: "/images/icon.svg",
        title: "Vector Logo Design",
        description:
            "Receive scalable vector files that maintain quality across all applications, from business cards to billboards."
    },
    {
        id: 6,
        icon: "/images/icon1.svg",
        title: "Brand Style Guide",
        description:
            "Ensure consistent branding across digital and print materials with a comprehensive brand style guide."
    }
];

const processInfo = [
    {
        id: "01",
        title: "Brand Discovery",
        desc: "We learn about your business, industry, competitors, target audience, and brand values."
    },
    {
        id: "02",
        title: "Research & Inspiration",
        desc: "Our designers research market trends and competitors to create a logo that is distinctive and relevant."
    },
    {
        id: "03",
        title: "Concept Development",
        desc: "We sketch and develop multiple logo concepts based on your business goals and creative direction."
    },
    {
        id: "04",
        title: "Design Presentation",
        desc: "Selected concepts are presented with explanations of the design approach, symbolism, and brand relevance."
    },
    {
        id: "05",
        title: "Feedback & Revisions",
        desc: "We refine the chosen concept based on your feedback to ensure it aligns perfectly with your vision."
    },
    {
        id: "06",
        title: "Finalization",
        desc: "The approved logo is polished and prepared in multiple formats for print and digital use."
    },
    {
        id: "07",
        title: "File Delivery",
        desc: "You receive all required files, including vector and high-resolution formats, along with a brand usage guide."
    }
];
const FAQ_DATA = [
    {
        id: 1,
        question: "Why is a professional logo important?",
        answer: "A professionally designed logo creates a strong first impression, builds trust, improves brand recognition, and helps differentiate your business from competitors.",
        defaultOpen: false,
    },
    {
        id: 2,
        question: "How many logo concepts will I receive?",
        answer: "We present multiple original logo concepts based on your requirements, allowing you to choose the direction that best represents your brand.",
        defaultOpen: true,
    },
    {
        id: 3,
        question: "Will I receive editable source files?",
        answer: "Yes. We provide vector source files in formats such as AI, EPS, and SVG, along with high-resolution PNG, PDF, and JPG files.",
        defaultOpen: false,
    },
    {
        id: 4,
        question: "Can you redesign my existing logo?",
        answer: "Absolutely. We can modernize your current logo while preserving the elements that make your brand recognizable.",
        defaultOpen: false,
    },
    {
        id: 5,
        question: "Where can I use my logo?",
        answer: "Your logo can be used on websites, social media, business cards, letterheads, brochures, packaging, signage, uniforms, promotional materials, and digital advertisements.",
        defaultOpen: false,
    },
    {
        id: 6,
        question: "Do you provide branding services beyond logo design?",
        answer: "Yes. We also create complete brand identity systems, including color palettes, typography, brand guidelines, stationery, and other visual assets.",
        defaultOpen: false,
    },
    {
        id: 7,
        question: "How many rounds of revisions are included?",
        answer: "We include three rounds of revisions in our standard logo design package. Additional revision rounds can be arranged based on your project requirements to ensure you're completely satisfied with the final design.",
        defaultOpen: false,
    },
    {
        id: 8,
        question: "What is the typical turnaround time for a logo design project?",
        answer: "Most logo design projects are completed within 7–14 working days, depending on the project's complexity, the number of concepts required, and the revision rounds involved.",
        defaultOpen: false,
    },
];

const metrics6 = [
    "Brand Consultation",
    "Competitor Research",
    "Multiple Initial Concepts",
    "Revision Rounds",
    "Final Logo Files",
    "Vector Source Files",
    "Transparent PNG Files",
    "Brand Color Palette",
    "Typography Recommendations",
    "Logo Usage Guidelines"
]




export default function MarketingAutomation() {
    return (
        <>
            <div className="smm-page">
                <Header />
                <InnerServiceBanner
                    video="/videos/innerservicevideos/innerservicebanner.mp4"
                    marquee={ldMarquee}
                    text="We are logo design experts focused on creating unique, memorable, and impactful brand identities that reflect your business values and leave a lasting impression."
                    showArrow={true}
                />
                <InnerServiceAbout heading={"Create a Memorable Brand Identity with Professional Logo Design."} content={<>Your logo is the face of your brand and often the first thing customers notice. A professionally designed logo communicates your business values, builds credibility, and creates a lasting impression. Our Logo Design services help businesses establish a strong visual identity through creative, unique, and timeless logo designs that resonate with their target audience.
                    <br></br>Whether you're launching a new business, rebranding an existing company, or refreshing your visual identity, our designers create logos that reflect your brand personality and support long-term business growth.

                </>} />
                <InnerServiceServices servicesData={servicesInfo} subtitle={"Our Logo Design Services"} />
               
                <OurProcess processSteps={processInfo} showImages={false} />
                 <InnerServiceAbout heading={"Why Choose Our Logo Design Services?"} content={<>Our design approach combines creativity, strategy, and branding expertise to create logos that are memorable, versatile, and future-ready.
                </>} />
                <KeyMetrics heading={"What's Included in Our Logo Design Package?"}
                    metrics={metrics6} />
                <InnerServiceFaq faqdata={FAQ_DATA} />
                <MultiImagesCTA
                    showtext={false}
                    heading={"Build a Brand That Stands Out"}
                    para={"A great logo isn't just designed—it's built with your audience, your industry, and your future in mind. Web Anatomy creates original, versatile, and memorable logos that represent your business consistently across every platform and help your brand stand out for years to come. Contact us today to discuss your logo design project and build a brand identity that leaves a lasting impression."}
                />
                <Footer />
            </div>
        </>
    )
}