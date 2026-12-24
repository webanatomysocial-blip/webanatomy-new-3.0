import WorksClient from "./WorksClient";

export const metadata = {
  alternates: { canonical: "/success-stories" },
  title: "Client Success Stories | Web Anatomy Case Studies",
  description:
    "Discover real client success stories and case studies from Web Anatomy featuring website development, branding, SEO, UI/UX design, and performance marketing results.",
};

export default function WorksPage() {
  return <WorksClient />;
}
