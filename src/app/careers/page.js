export const metadata = {
  alternates: { canonical: "/careers" },
  title: "Careers at Web Anatomy | Join Our Creative Team",
  description:
    "Join Web Anatomy and build your career in web development, UI/UX, branding, SEO, digital marketing, content, and sales. Explore our current job openings.",
};

import CareersBanner from "@/components/CareersComponents/CareersBanner";
import CompetitivePros from "@/components/CareersComponents/CompetitivePros";
import CareersCarousel from "@/components/CareersComponents/CareersCarousel";
import OpenPositions from "@/components/CareersComponents/OpenPositions";
import CareersFloatingButtons from "@/components/CareersComponents/CareersFloatingButtons";
import GloballyConnected from "@/components/AboutComponents/GloballyConnected";
import MultiImagesCTA from "@/components/MultiImagesCTA";

async function getJobs() {
    try {
        const res = await fetch("https://loooped.in/api/public/careers/jobs", { next: { revalidate: 300 } });
        if (!res.ok) return null;
        const data = await res.json();
        return Array.isArray(data) ? data : data?.jobs ?? data?.data ?? null;
    } catch {
        return null;
    }
}

export default async function CareersPage() {
    const jobs = await getJobs();
    return (
        <>
            <CareersBanner />
            <CompetitivePros />
            <OpenPositions jobs={jobs} />
            <CareersCarousel />
            <MultiImagesCTA aiPrompt="What can you tell me about the career options at Web Anatomy?" />
            <CareersFloatingButtons />
        </>
    );
}

