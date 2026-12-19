
import React, { useState } from "react";
import { useSubmitContactMessage } from "../../network/me/queries";

const enquiryTypes = [
  "General Enquiry",
  "Account Assistance",
  "Deposit Support",
  "Withdrawal Support",
  "Investment Enquiry",
  "Technical Issue",
  "Other",
];

const contactTopics = [
  {
    title: "Account assistance",
    description:
      "Need help accessing your account or understanding a platform feature?",
    href: "/security",
    linkLabel: "Account security",
  },
  {
    title: "Deposits and withdrawals",
    description:
      "Find out more about funding your wallet and requesting withdrawals.",
    href: "/why-avendcrest",
    linkLabel: "How InvestNovar works",
  },
  {
    title: "Investment enquiries",
    description:
      "Understand available plans, investment durations and maturity terms.",
    href: "/#investment-plans",
    linkLabel: "Explore investment plans",
  },
];

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  enquiryType: string;
  message: string;
}

type SubmissionStatus = "success" | "error" | "";

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  enquiryType: "General Enquiry",
  message: "",
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("");

  const { mutate: submitContactMessage, isPending } =
    useSubmitContactMessage();

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmissionMessage("");
    setSubmissionStatus("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending) return;

    setSubmissionMessage("");
    setSubmissionStatus("");

    submitContactMessage(formData, {
      onSuccess: (response) => {
        setSubmissionMessage(
          response.message || "Your message has been received. Our team will get back to you soon."
        );

        setSubmissionStatus("success");
        setFormData(initialForm);
      },

      onError: (error) => {
        const apiError = error as Error & {
          response?: {
            data?: {
              message?: string;
            };
          };
        };

        setSubmissionMessage(
          apiError.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again."
        );

        setSubmissionStatus("error");
      },
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#160609] font-sans text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(155,15,6,0.14),transparent_48%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D53E0F] sm:text-sm">
              We're here to help
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let's start a{" "}
              <span className="text-[#D53E0F]">conversation.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Have a question about InvestNovar? Need assistance with your
              account, wallet or investments? Send us a message and tell us
              how we can help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact form and information */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left information */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
              Contact InvestNovar
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              How can we assist you?
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Whether you have a general question or need help with a
              specific platform feature, use the contact form to tell us
              about your enquiry.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#D53E0F]/10 text-xl text-[#D53E0F]">
                  ?
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    General enquiries
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                    Questions about InvestNovar, its services or how the
                    platform works.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#D53E0F]/10 text-xl text-[#D53E0F]">
                  ◈
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Account and transaction support
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                    Enquiries involving account access, deposits,
                    withdrawals and investment activity.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#D53E0F]/10 text-xl text-[#D53E0F]">
                  !
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Security concerns
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                    If you notice suspicious account activity, report
                    your concern through the appropriate official
                    support channel.
                  </p>

                  <a
                    href="/security"
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D53E0F]"
                  >
                    Security information
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-white/10 bg-gradient-to-br from-[#351418] to-[#250F12] p-6">
              <h3 className="font-semibold text-white">
                A quick reminder
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                Never include your password, private keys, seed phrase
                or authentication codes in a contact message. InvestNovar
                support should not need these credentials to assist you.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-b from-[#351418] to-[#250F12] p-6 sm:p-9">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-white">
                Send us a message
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                Complete the form below with the details of your enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-white"
                  >
                    Full name <span className="text-[#D53E0F]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    disabled={isPending}
                    className="w-full rounded-lg border border-white/10 bg-[#160609] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-[#777b83] focus:border-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-white"
                  >
                    Email address <span className="text-[#D53E0F]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    maxLength={254}
                    disabled={isPending}
                    className="w-full rounded-lg border border-white/10 bg-[#160609] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-[#777b83] focus:border-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Enquiry type <span className="text-[#D53E0F]">*</span>
                </label>

                <select
                  id="contact-type"
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  required
                  disabled={isPending}
                  className="w-full rounded-lg border border-white/10 bg-[#160609] px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Subject <span className="text-[#D53E0F]">*</span>
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your message about?"
                  required
                  maxLength={150}
                  disabled={isPending}
                  className="w-full rounded-lg border border-white/10 bg-[#160609] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-[#777b83] focus:border-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Your message <span className="text-[#D53E0F]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={6}
                  required
                  minLength={10}
                  maxLength={3000}
                  disabled={isPending}
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#160609] px-4 py-3.5 text-sm leading-7 text-white outline-none transition-colors placeholder:text-[#777b83] focus:border-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
                />

                <p className="mt-2 text-right text-xs text-[#777b83]">
                  {formData.message.length}/3000 characters
                </p>
              </div>

              <p className="text-xs leading-6 text-[#ADAEB0]">
                By submitting this form, you acknowledge that your
                information will be handled in accordance with our{" "}
                <a
                  href="/privacy"
                  className="font-medium text-white underline underline-offset-4 hover:text-[#D53E0F]"
                >
                  Privacy Policy
                </a>.
              </p>

              {/* Submission feedback */}
              {submissionMessage && (
                <div
                  role={submissionStatus === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`rounded-lg border px-4 py-3 text-sm leading-6 ${
                    submissionStatus === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-300"
                      : "border-red-500/30 bg-red-500/10 text-red-300"
                  }`}
                >
                  {submissionMessage}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isPending}
                className="flex w-full items-center justify-center gap-3 rounded-md bg-[#9B0F06] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#D53E0F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#9B0F06]"
              >
                {isPending ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>

                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Helpful links */}
      <section className="border-y border-white/10 bg-[#1C0B0E]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
              Helpful resources
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Looking for something specific?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#ADAEB0]">
              You may find the information you need in one of these
              sections.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactTopics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-xl border border-white/10 bg-gradient-to-b from-[#351418] to-[#250F12] p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {topic.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {topic.description}
                </p>

                <a
                  href={topic.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D53E0F]"
                >
                  {topic.linkLabel}
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(155,15,6,0.14),transparent_60%)]" />

        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore InvestNovar.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Discover supported digital assets, explore investment plans
            and learn more about the platform.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/why-avendcrest"
              className="rounded-md bg-[#9B0F06] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#D53E0F]"
            >
              Discover InvestNovar
            </a>

            <a
              href="/#investment-plans"
              className="rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Explore Investment Plans
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
