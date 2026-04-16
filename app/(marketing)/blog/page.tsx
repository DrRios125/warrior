import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Homeowner tips and local lawn care articles from Warrior Landscaping for the Forney area.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Lawn care and landscaping tips for homeowners in the Forney area"
        description="This page is set up for future content marketing, SEO expansion, and homeowner education without needing a CMS yet."
        imageSrc="/images/gallery/IMG_9353.jpeg"
        imageAlt="Trimmed shrubs and clean landscaping near a home"
        highlights={["Homeowner Tips", "Local Focus", "Future SEO Expansion"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "Request a Quote", href: "/contact" }}
      />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="surface-card overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/14" />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    <span>{post.category}</span>
                    <span>{post.publishedAt}</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold leading-tight">{post.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Need help now instead of reading through lawn care tips?"
        description="Call for the fastest response, or send your property details through the contact form and we can point you toward the right service."
      />
    </>
  );
}
