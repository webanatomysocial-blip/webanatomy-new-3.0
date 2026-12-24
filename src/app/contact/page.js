import ContactClient from "./ContactClient";
import ContactFloatingButtons from "@/components/ContactFloatingButtons";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Web Anatomy | Let's Build Something Great",
  description:
    "Get in touch with Web Anatomy for web development, UI/UX, branding, SEO, and digital marketing services. Let's discuss your next project today.",
};

export default function ContactPage() {
  return (
    <>
      <ContactClient />
      <ContactFloatingButtons />
    </>
  );
}
