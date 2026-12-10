import type { Metadata } from "next";
import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";
import { FeatureRows, PageIntro } from "@/components/visual-ui";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Odoo Bangladesh",
  description:
    "Odoo Bangladesh is an independent educational community platform for Odoo ERP in Bangladesh. Guides, training, packages, and consultation paths — not affiliated with Odoo S.A.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="site-container section-y">
      <div className="mx-auto max-w-[var(--reading)]">
        <div className="mb-8">
          <SiteLogo
            variant="horizontal"
            className="h-[3.25rem] w-auto min-w-[120px]"
          />
        </div>
        <PageIntro
          eyebrow="Community platform"
          title="About this portal"
          description={
            <>
              Odoo Bangladesh is an independent community-style educational site
              for people and businesses exploring Odoo ERP in Bangladesh. We keep
              an educational tone for trust. This portal is not affiliated with
              Odoo S.A.
            </>
          }
        />

        <div className="mt-10 grid gap-6">
          <section className="card-standard p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              What this portal is
            </h2>
            <div className="mt-4">
              <FeatureRows
                items={[
                  {
                    icon: "book",
                    title:
                      "Guides, industry pages, module explainers, and comparisons",
                  },
                  {
                    icon: "graduation",
                    title:
                      "Training pathways for professionals and company teams",
                  },
                  {
                    icon: "boxes",
                    title:
                      "Package overviews and consultation forms for business buyers",
                  },
                  {
                    icon: "users",
                    title: "Events, webinars, and newsletter nurture",
                  },
                ]}
              />
            </div>
          </section>

          <section className="card-standard p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              What this portal is not
            </h2>
            <div className="mt-4">
              <FeatureRows
                items={[
                  { icon: "shield", title: "Not affiliated with Odoo S.A." },
                  {
                    icon: "alert",
                    title: "Not an official Odoo channel or sales storefront",
                  },
                  {
                    icon: "alert",
                    title:
                      "Not the place for broad “what is ERP” education (see ERP Bangladesh for that)",
                  },
                ]}
              />
            </div>
          </section>

          <section className="card-standard p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Related resources
            </h2>
            <div className="mt-4">
              <FeatureRows
                items={[
                  {
                    icon: "layers",
                    title: "odoobangladesh.com",
                    description:
                      "Odoo education, SEO, packages, training, and consultation paths",
                  },
                  {
                    icon: "link",
                    title: (
                      <a
                        href={siteConfig.sisterSites.erpbangladesh.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-tertiary"
                      >
                        erpbangladesh.com
                      </a>
                    ),
                    description:
                      "Early-stage ERP research before Odoo is chosen",
                  },
                ]}
              />
            </div>
          </section>

          <section className="card-standard p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Contact
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              For ERP consultation and learning questions:{" "}
              <a
                className="btn-tertiary"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
              , or WhatsApp via the site button.
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/packages" className="btn-primary">
            View packages
          </Link>
          <Link href="/contact" className="btn-secondary">
            Request consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
