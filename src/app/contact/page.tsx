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
            I would love to <em className="text-accent">hear from you.</em>
          </>
        }
        lede={`${profile.availability}. Whether you are hiring, working on something cool, or just want to say hi, send me a message and I will get back to you within two days.`}
      />

      <MarginSection label="Send a message" id="send-message">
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
          You can also find me on LinkedIn at{" "}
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
