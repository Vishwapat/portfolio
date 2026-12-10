import { ContactForm } from "@/components/contact/contact-form";
import { MarginSection } from "@/components/ui/notes";
import { PageIntro } from "@/components/ui/page-intro";
import { site } from "@/config/site";
import { profile } from "@/content/profile";
import { readEmailJsConfig } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Vishwa Patel about internships, co-ops and projects. Leave a note or reach out on LinkedIn.",
  path: "/contact",
});

// literal keys so next inlines them at build time
const emailJs = readEmailJsConfig({
  NEXT_PUBLIC_EMAILJS_SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
});

const linkClass = "link-draw text-accent";

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title={
          <>
            Office hours are <em className="text-accent">open.</em>
          </>
        }
        lede={`${profile.availability}. Hiring, building something, or have a question about my work? Leave a note below and I will reply within two days.`}
      />

      <MarginSection label="Leave a note" id="note">
        <div className="max-w-2xl">
          {emailJs ? (
            <ContactForm config={emailJs} />
          ) : (
            <p className="py-4 text-fg-soft">
              The form is offline right now. LinkedIn is the best way to reach me.
            </p>
          )}
        </div>
      </MarginSection>

      <MarginSection label="Elsewhere" id="elsewhere" className="mt-16 md:mt-20">
        <p className="max-w-[56ch] text-lg leading-relaxed text-fg-soft">
          Prefer LinkedIn? Find me at{" "}
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            in/vishwa-p-518408328
          </a>
          . The code lives on{" "}
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            github.com/Vishwapat
          </a>
          , and my{" "}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>
            resume is a PDF
          </a>
          . I am based in {profile.location} and happy to work on site, hybrid or remote.
        </p>
      </MarginSection>
    </>
  );
}
