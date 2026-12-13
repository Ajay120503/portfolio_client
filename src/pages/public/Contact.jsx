import { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  ArrowUpRight,
  Send,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Globe,
  Check,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import AsyncButton from "../../components/ui/AsyncButton";
import { useProfile, useSettings } from "../../hooks/usePortfolioData";
import { contactAPI } from "../../api";
const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254),
  subject: z
    .string()
    .trim()
    .min(3, "Give your message a short subject.")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your idea.")
    .max(5000),
});
const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
  website: Globe,
};
export default function Contact() {
  const { data: profile } = useProfile();
  const { data: settings } = useSettings();
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const subject = watch("subject");
  const message = watch("message");
  const socialLinks = Object.entries(profile?.socialLinks || {}).filter(
    ([platform, url]) => socialIcons[platform] && /^https?:\/\//i.test(url),
  );
  const onSubmit = async (data) => {
    setResult(null);
    try {
      await contactAPI.submit(data);
      reset();
      setResult({
        success: true,
        text: "Your message is on its way. Thank you for sharing your idea — I’ll reply using the email you provided.",
      });
    } catch {
      setResult({
        success: false,
        text: "Your message couldn’t be sent. Your draft is still here. Please try again.",
      });
    }
  };
  const field = (name, label, number, placeholder, type = "text") => (
    <div className={`brief-field brief-field--${name}`}>
      <label htmlFor={`contact-${name}`}>
        <span>{number}</span>
        {label}
      </label>
      <input
        id={`contact-${name}`}
        {...register(name)}
        type={type}
        autoComplete={
          name === "name" ? "name" : name === "email" ? "email" : "off"
        }
        maxLength={name === "email" ? 254 : name === "name" ? 100 : 200}
        placeholder={placeholder}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
      />
      {errors[name] && (
        <p id={`contact-${name}-error`} className="brief-error" role="alert">
          {errors[name].message}
        </p>
      )}
    </div>
  );
  return (
    <HelmetProvider>
      <Helmet>
        <title>Contact | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content" className="public-section">
          <div className="public-container">
            <PublicSectionHeading
              as="h1"
              kicker="Get in touch"
              title="A good idea"
              accent="starts here."
              description="A project, a collaboration, or a simple hello. Tell me what you’re thinking."
            />
            <div className="contact-studio">
              <SectionReveal className="contact-intro">
                <div className="contact-invitation">
                  <p className="eyebrow">An open conversation / 01</p>
                  <ArrowUpRight
                    className="contact-invitation-arrow"
                    strokeWidth={1}
                    aria-hidden="true"
                  />
                  <h2>
                    Big idea.
                    <br />
                    Small first step.
                  </h2>
                  <p>
                    Start with what you know. The goal, the challenge, or the
                    thing you wish existed.
                  </p>
                  {profile?.isAvailableForWork === true && (
                    <p className="contact-availability">
                      <span />
                      <span>
                        {profile.availabilityText ||
                          "Available for new projects"}
                      </span>
                    </p>
                  )}
                </div>
                <div className="contact-guide">
                  <p className="eyebrow">A helpful starting point</p>
                  <ol>
                    <li>
                      <span>01</span>
                      <div>
                        <h3>The idea</h3>
                        <p>What would you like to create or improve?</p>
                      </div>
                    </li>
                    <li>
                      <span>02</span>
                      <div>
                        <h3>The context</h3>
                        <p>Share your audience, timeline, or a reference.</p>
                      </div>
                    </li>
                    <li>
                      <span>03</span>
                      <div>
                        <h3>The conversation</h3>
                        <p>We can work through the next steps together.</p>
                      </div>
                    </li>
                  </ol>
                </div>
                {!!socialLinks.length && (
                  <nav className="contact-socials" aria-label="Social profiles">
                    <p className="eyebrow">Elsewhere on the internet</p>
                    {socialLinks.map(([platform, url]) => {
                      const Icon = socialIcons[platform];
                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon size={18} />
                          <span>{platform}</span>
                          <ArrowUpRight size={17} />
                        </a>
                      );
                    })}
                  </nav>
                )}
              </SectionReveal>
              <SectionReveal className="contact-brief">
                <div className="brief-heading">
                  <div>
                    <p className="eyebrow">Your project brief / 02</p>
                    <h2>Let’s hear it.</h2>
                  </div>
                  <span aria-hidden="true">↗</span>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <fieldset disabled={isSubmitting}>
                    <legend className="sr-only">Tell me about your idea</legend>
                    <div className="brief-identity">
                      {field(
                        "name",
                        "Your name",
                        "01",
                        "How should I call you?",
                      )}
                      {field(
                        "email",
                        "Email address",
                        "02",
                        "you@example.com",
                        "email",
                      )}
                    </div>
                    {field(
                      "subject",
                      "What’s on your mind?",
                      "03",
                      "Give your idea a name",
                    )}
                    <div
                      className="brief-topics"
                      aria-label="Suggested subjects"
                    >
                      {[
                        "A new project",
                        "A creative collaboration",
                        "Just saying hello",
                      ].map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={subject === topic}
                          onClick={() =>
                            setValue("subject", topic, {
                              shouldValidate: !!errors.subject,
                            })
                          }
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                    <div className="brief-field">
                      <label htmlFor="contact-message">
                        <span>04</span>A little more about it
                      </label>
                      <textarea
                        id="contact-message"
                        {...register("message")}
                        rows={7}
                        maxLength={5000}
                        placeholder="The idea, the audience, the ambition…"
                        aria-invalid={!!errors.message}
                        aria-describedby={`contact-message-count${errors.message ? " contact-message-error" : ""}`}
                      />
                      <div className="brief-message-bottom">
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            className="brief-error"
                            role="alert"
                          >
                            {errors.message.message}
                          </p>
                        )}
                        <span id="contact-message-count">
                          {message.length} / 5,000
                        </span>
                      </div>
                    </div>
                    <AsyncButton
                      type="submit"
                      busy={isSubmitting}
                      busyLabel="Sending your message…"
                      icon={<Send size={18} />}
                      className="btn-primary brief-submit"
                    >
                      Send your message
                      <ArrowUpRight size={18} />
                    </AsyncButton>
                  </fieldset>
                  {result && (
                    <div
                      className={`brief-result ${result.success ? "brief-result--success" : ""}`}
                      role={result.success ? "status" : "alert"}
                    >
                      {result.success && <Check size={20} />}
                      <p>{result.text}</p>
                    </div>
                  )}
                </form>
              </SectionReveal>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
