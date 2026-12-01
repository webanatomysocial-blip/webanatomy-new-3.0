import case2 from "../works/Work-images/Theat.png";
import case3 from "../works/Work-images/togglenow.png";
import case4 from "../works/Work-images/Pied.png";
import sase from "../works/Work-images/sase.png";
import { FiArrowUpRight, FiStar, FiActivity, FiBriefcase, FiHeart, FiTrendingUp } from "react-icons/fi";
import erynitsBanner from "../WorkImages/eryntis/1.webp";
import mudraBanner from "../WorkImages/mudra/1.webp";
import prugensBanner from "../WorkImages/prugens/1.webp";
import leenusIndiaCard from "../WorkImages/leenus-india/leenus-card-ipad.jpg";
import nreCaseStudyCard from "../WorkImages/nre/card.webp";


export const worksMetadata = [
  {
    id: "nre-industries",
    title: "Driving ₹4 Crore in Industrial Revenue For NRE Through Performance Marketing",
    category: "Ads",
    description: "How Web Anatomy built a digital growth system for NRE Industries LLP across Meta Ads, Google Ads, SEO and organic social, generating ₹4 Crore in storage tank revenue.",
    image: nreCaseStudyCard,
    slug: "nre-industries",
    icon: FiBriefcase,
    logoImage: null,
    hideInPortfolio: true, // page is live at /success-stories/nre-industries but hidden from the listing and home page
  },
  {
    id: "ToggleNow",
    title: "ToggleNow - Transforming ToggleNow’s Enterprise Digital Presence",
    category: "UI/UX",
    description: "ToggleNow is a comprehensive SaaS platform designed to streamline project management, team collaboration, and business automation.",
    image: case3,
    slug: "togglenow",
    icon: FiArrowUpRight,
    logoImage: null, // Add your logo import here
  },
  {
    id: "threatsenseai",
    title: "ThreatSenseAI",
    category: "Branding",
    description: "ThreatSenseAI is a comprehensive SaaS platform designed to streamline project management, team collaboration, and business automation.",
    image: case2,
    slug: "threatsenseai",
    icon: FiActivity,
    logoImage: null, // Add your logo import here
  },
  {
    id: "TheSase",
    title: "TheSase - Transforming Project Management",
    category: "UI/UX",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    image: sase,
    slug: "thesase",
    icon: FiBriefcase,
    logoImage: null, // Add your logo import here
  },
  {
    id: "piedpippers",
    title: "The Pied Piper: A Children's Club",
    category: "Branding",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    image: case4,
    slug: "pied-piper",
    icon: FiStar,
    logoImage: null, // Add your logo import here
  },
  {
    id: "eryntis-tech-forward-identity-with-a-minimal-touch",
    title: "Eryntis - Tech-Forward Identity",
    category: "Branding",
    description: "A clean, minimalist brand that communicates innovation, reliability, and precision without unnecessary complexity.",
    image: erynitsBanner,
    slug: "eryntis-tech-forward-identity-with-a-minimal-touch",
    icon: FiHeart,
    logoImage: null,
    hideInPortfolio: true,
  },
  {
    id: "mudra-yoga-crafting-a-yoga-studio-identity",
    title: "Mudra - Modern Yoga Studio Identity",
    category: "Branding",
    description: "A brand identity that honors the deep traditions of yoga while presenting a clean, modern aesthetic.",
    image: mudraBanner,
    slug: "mudra-yoga-crafting-a-yoga-studio-identity",
    icon: FiActivity,
    logoImage: null,
    hideInPortfolio: true,
  },
  {
    id: "prugens-consulting-crafting-distinctive-brand-stories",
    title: "Prugens - Distinctive Brand Stories",
    category: "Branding",
    description: "A bold new voice in consulting, designed to stand out in a sea of corporate sameness.",
    image: prugensBanner,
    slug: "prugens-consulting-crafting-distinctive-brand-stories",
    icon: FiBriefcase,
    logoImage: null,
    hideInPortfolio: true,
  },
  {
    id: "leenus-india",
    title: "Leenus India – Generating ₹54 Cr+ Pipeline with ₹47K in Ad Spend",
    category: "Ads",
    description: "Turning a small, disciplined ad budget into ₹54 Crore+ in business opportunity for an underground infrastructure company through category-split paid search, bilingual creative and organic/AI search visibility.",
    image: leenusIndiaCard,
    slug: "leenus-india",
    icon: FiTrendingUp,
    logoImage: null,
  },
];
