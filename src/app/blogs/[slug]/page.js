import React from "react";
import BlogPostClient from "./BlogPostClient";

export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.API_URL}/api/posts.php?type=blog`, {
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    if (data.status === "success" && Array.isArray(data.data)) {
      return data.data.map((post) => ({ slug: post.slug }));
    }
  } catch {}
  return [];
}

async function fetchPost(slug) {
  try {
    const res = await fetch(
      `${process.env.API_URL}/api/posts.php?slug=${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) }
    );
    const data = await res.json();
    return data.status === "success" ? data.data : null;
  } catch {
    return null;
  }
}

// SEO audit titles/descriptions; the CMS has no meta-title field.
const SEO_TITLES = {
  "xlr8-web-anatomys-digital-game-changer-for-your-business-adventure": "XLR8: A Digital Growth Solution for Businesses",
  "revving-up-organic-growth-for-education-sector-with-web-anatomy": "SEO Growth Strategies for the Education Sector",
  "step-by-step-guide-to-using-google-analytics-for-seo-optimization": "Google Analytics for SEO: A Step-by-Step Guide",
  "from-zero-to-hero-how-small-brands-can-make-a-big-impact-with-limited-resources": "How Small Brands Can Grow on a Limited Budget",
  "10-dental-seo-strategies-to-boost-your-practices-online-visibility": "10 Dental SEO Strategies to Improve Online Visibility",
  "the-next-frontier-in-digital-marketing-trends-and-tech-to-watch-in-2024": "Digital Marketing Trends and Technology to Watch",
  "boosting-up-organic-growth-for-dental-clinics-with-web-anatomy": "SEO Strategies to Grow Dental Clinics Online",
  "how-to-turn-your-social-media-followers-into-paying-customers": "Turn Social Media Followers Into Paying Customers",
  "seo-strategy-for-ecommerce-websites-to-get-more-organic-traffic": "Ecommerce SEO Strategies to Increase Organic Traffic",
  "how-to-think-outside-the-box-with-your-digital-marketing-strategies": "Creative Digital Marketing Strategies for Business Growth",
  "how-to-optimise-your-healthcare-site-for-better-search-engine-rankings": "Healthcare SEO: Improve Your Website Rankings",
  "digital-marketing-hacks-spotlight-from-your-competitors": "10 Digital Marketing Hacks to Beat Competitors",
  "a-comprehensive-guide-to-boost-your-restaurants-digital-presence": "Restaurant Digital Marketing: A Complete Guide",
  "click-donate-repeat-digital-marketing-magic-for-non-profits": "Digital Marketing Strategies for Nonprofits",
  "b2b-digital-transformation-growth-web-anatomy": "Digital Transformation Strategies for B2B Growth",
  "material-design-b2b-saas": "Material Design for B2B and SaaS Platforms",
  "digital-marketing-for-local-businesses-strategies-for-success": "Local Business Digital Marketing Strategies",
  "boost-your-brand-with-expert-branding-strategy-consulting-in-india": "Brand Strategy Consulting in India for Business Growth",
  "brand-strategy-for-small-businesses-9-tricks-to-look-premium-on-a-small-budget": "9 Brand Strategy Tips for Small Businesses",
  "google-answer-to-chatgpt-the-exciting-new-bard-ai-technology": "Google Bard AI: Google's Answer to ChatGPT",
  "the-psychology-behind-consumer-decisions": "Consumer Psychology: What Drives Buying Decisions?",
  "digital-detox-why-your-next-marketing-campaign-should-encourage-unplugging": "Digital Detox: A New Approach to Marketing Campaigns",
  "how-to-create-content-that-google-will-love-2": "How to Create Content Google and Readers Love",
  "why-your-ads-arent-converting": "Why Your Ads Aren't Converting: Common Reasons",
  "why-stellar-web-design-and-smart-seo-are-the-dynamic-duo-for-business-success": "Why Web Design and SEO Matter for Business Growth",
  "content-quality-in-the-age-of-llms": "Content Quality in the Age of AI and LLMs"
};

const SEO_DESCRIPTIONS = {
  "ai-isnt-just-changing":
    "Explore how AI is transforming search and SEO, and discover strategies to improve online visibility and stay ahead in the evolving digital landscape.",
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await fetchPost(slug);
  if (!post) return { title: "Blog | Webanatomy" };
  return {
    title: SEO_TITLES[slug] || post.title,
    description: SEO_DESCRIPTIONS[slug] || post.meta_description || post.excerpt || "",
    alternates: { canonical: `/blogs/${slug}` },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const initialPost = await fetchPost(slug);
  return <BlogPostClient slug={slug} initialPost={initialPost} />;
}
