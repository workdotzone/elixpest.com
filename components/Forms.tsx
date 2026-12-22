"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { leads } from "@/lib/site";
type FormType = "contact" | "booking";
type Status = {
  state: "idle" | "sending" | "success" | "error";
  message: string;
};
type Field = HTMLInputElement | HTMLTextAreaElement;
const failed = "Sorry, we could not send your request. Please call +91 94246 66660.";

/** Saves an enquiry to Supabase, then emails a copy. Returns an error message, or null. */
async function submitLead(formType: FormType, values: typeof emptyForm): Promise<string | null> {
  const lead = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()]),
  );
  if (!lead.name) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return "Please enter a valid email address.";
  const enquiry = { form_type: formType, ...lead, source_path: window.location.pathname };
  try {
    const response = await fetch(`${leads.url}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: leads.key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(enquiry),
    });
    if (!response.ok) return failed;
    // The enquiry is saved, so an email problem must not show the visitor an error.
    fetch("/api/enquiry/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      keepalive: true,
    }).catch(() => {});
    return null;
  } catch {
    return failed;
  }
}
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};
function useLeadForm(formType: FormType) {
  const [values, setValues] = useState(emptyForm);
  const [status, setStatus] = useState<Status>({
    state: "idle",
    message: "",
  });
  return {
    values,
    status,
    set: (field: keyof typeof emptyForm) => (event: ChangeEvent<Field>) => {
      const { value } = event.target;
      setValues((current) => ({
        ...current,
        [field]: value,
      }));
    },
    handleSubmit: async (event: FormEvent) => {
      event.preventDefault();
      if (status.state === "sending") return;
      setStatus({
        state: "sending",
        message: "",
      });
      const error = await submitLead(formType, values);
      if (error)
        return setStatus({
          state: "error",
          message: error,
        });
      setValues(emptyForm);
      setStatus({
        state: "success",
        message: "Thank you! Your request has been sent. We will call you back shortly.",
      });
    },
    reset: () => {
      setValues(emptyForm);
      setStatus({
        state: "idle",
        message: "",
      });
    },
  };
}
function FormStatus({ status, tone = "light" }: { status: Status; tone?: "light" | "dark" }) {
  if (status.state !== "success" && status.state !== "error") return null;
  const colors =
    tone === "light"
      ? {
          success: "text-white",
          error: "text-yellow-200",
        }
      : {
          success: "text-green-300",
          error: "text-red-300",
        };
  return (
    <p role="status" className={`text-sm m-0 ${colors[status.state]}`}>
      {status.message}
    </p>
  );
}
const sidebarInput =
  "w-full p-2.5 bg-white border-none focus:outline-none focus:ring-2 focus:ring-black text-sm";
export function SidebarForm({ buttonClass: buttonClass }: { buttonClass: string }) {
  const {
    values: values,
    set: set,
    status: status,
    handleSubmit: handleSubmit,
  } = useLeadForm("booking");
  return (
    <form className="space-y-2.5" onSubmit={handleSubmit}>
      <input
        type="text"
        required={true}
        value={values.name}
        onChange={set("name")}
        name="name"
        aria-label="Your name"
        autoComplete="name"
        placeholder="Please enter your name."
        className={sidebarInput}
      />
      <input
        type="email"
        required={true}
        value={values.email}
        onChange={set("email")}
        name="email"
        aria-label="Email address"
        autoComplete="email"
        placeholder="Please enter your email."
        className={sidebarInput}
      />
      <input
        type="tel"
        value={values.phone}
        onChange={set("phone")}
        name="phone"
        aria-label="Phone number"
        autoComplete="tel"
        placeholder="Please enter your phone number."
        className={sidebarInput}
      />
      <input
        type="text"
        value={values.subject}
        onChange={set("subject")}
        name="subject"
        aria-label="Service or subject"
        placeholder="Please enter your service requirement."
        className={sidebarInput}
      />
      <textarea
        value={values.message}
        onChange={set("message")}
        name="message"
        aria-label="Message"
        placeholder="Please share your address and service requirement details."
        rows={3}
        className={sidebarInput}
      />
      <button type="submit" disabled={status.state === "sending"} className={buttonClass}>
        {status.state === "sending" ? "Sending..." : "Submit Now"}
      </button>
      <FormStatus status={status} />
    </form>
  );
}
const wideInput =
  "w-full p-3 bg-transparent border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-theme-colored2";
export function WideForm() {
  const {
    values: values,
    set: set,
    status: status,
    handleSubmit: handleSubmit,
  } = useLeadForm("booking");
  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-wrap -mx-2.5">
        <div className="w-full sm:w-1/2 px-2.5 mb-5">
          <input
            type="text"
            required={true}
            value={values.name}
            onChange={set("name")}
            name="name"
            aria-label="Your name"
            autoComplete="name"
            placeholder="Please enter your name."
            className={wideInput}
          />
        </div>
        <div className="w-full sm:w-1/2 px-2.5 mb-5">
          <input
            type="email"
            required={true}
            value={values.email}
            onChange={set("email")}
            name="email"
            aria-label="Email address"
            autoComplete="email"
            placeholder="Please enter your email."
            className={wideInput}
          />
        </div>
        <div className="w-full sm:w-1/2 px-2.5 mb-5">
          <input
            type="text"
            value={values.phone}
            onChange={set("phone")}
            name="phone"
            aria-label="Phone number"
            autoComplete="tel"
            placeholder="Please enter your phone number."
            className={wideInput}
          />
        </div>
        <div className="w-full sm:w-1/2 px-2.5 mb-5">
          <input
            type="text"
            value={values.subject}
            onChange={set("subject")}
            name="subject"
            aria-label="Service or subject"
            placeholder="Please enter your service requirement."
            className={wideInput}
          />
        </div>
        <div className="w-full px-2.5 mb-5">
          <textarea
            rows={5}
            value={values.message}
            onChange={set("message")}
            name="message"
            aria-label="Message"
            placeholder="Please share your address and service requirement details."
            className={wideInput}
          />
        </div>
        <div className="w-full sm:w-1/4 px-2.5">
          <button
            type="submit"
            disabled={status.state === "sending"}
            className="w-full bg-transparent border border-white text-white font-semibold py-2.5 px-5 uppercase hover:bg-white hover:text-black transition-colors"
          >
            {status.state === "sending" ? "Sending..." : "Submit Now"}
          </button>
        </div>
        <div className="w-full px-2.5 mt-4">
          <FormStatus status={status} tone="dark" />
        </div>
      </div>
    </form>
  );
}
export function EnquiryForm({
  formType: formType,
  subjectLabel: subjectLabel,
  subjectPlaceholder: subjectPlaceholder,
  messagePlaceholder: messagePlaceholder,
  messageRows = 4,
  submitLabel: submitLabel,
}: {
  formType: FormType;
  subjectLabel: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  messageRows?: number;
  submitLabel: string;
}) {
  const {
      values: values,
      set: set,
      status: status,
      handleSubmit: handleSubmit,
      reset: reset,
    } = useLeadForm(formType),
    inputClass = "w-full p-3 bg-white border-none focus:outline-none text-sm",
    labelClass = "block text-white text-[13px] font-semibold mb-2";
  return (
    <form className="flex flex-wrap -mx-2.5" onSubmit={handleSubmit}>
      <div className="w-full md:w-1/2 px-2.5 mb-4">
        <label className={labelClass}>
          Name <span>*</span>
        </label>
        <input
          type="text"
          required={true}
          value={values.name}
          onChange={set("name")}
          name="name"
          aria-label="Your name"
          autoComplete="name"
          placeholder="Please enter your name."
          className={inputClass}
        />
      </div>
      <div className="w-full md:w-1/2 px-2.5 mb-4">
        <label className={labelClass}>
          Email <span>*</span>
        </label>
        <input
          type="email"
          required={true}
          value={values.email}
          onChange={set("email")}
          name="email"
          aria-label="Email address"
          autoComplete="email"
          placeholder="Please enter your email."
          className={inputClass}
        />
      </div>
      <div className="w-full md:w-1/2 px-2.5 mb-4">
        <label className={labelClass}>
          {subjectLabel} <span>*</span>
        </label>
        <input
          type="text"
          required={true}
          value={values.subject}
          onChange={set("subject")}
          name="subject"
          aria-label="Service or subject"
          placeholder={subjectPlaceholder}
          className={inputClass}
        />
      </div>
      <div className="w-full md:w-1/2 px-2.5 mb-4">
        <label className={labelClass}>Phone</label>
        <input
          type="tel"
          value={values.phone}
          onChange={set("phone")}
          name="phone"
          aria-label="Phone number"
          autoComplete="tel"
          placeholder="Please enter your phone number."
          className={inputClass}
        />
      </div>
      <div className="w-full px-2.5 mb-5">
        <label className={labelClass}>Message</label>
        <textarea
          rows={messageRows}
          value={values.message}
          onChange={set("message")}
          name="message"
          aria-label="Message"
          placeholder={messagePlaceholder}
          className={inputClass}
        />
      </div>
      <div className="w-full px-2.5 flex flex-wrap gap-4 items-center">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="text-white text-[13px] py-2.5 px-5 hover:opacity-90 transition-opacity"
          style={{
            backgroundColor: "#202c45",
          }}
        >
          {status.state === "sending" ? "Sending..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={reset}
          className="text-white text-[13px] py-2.5 px-6 border border-white/70 hover:bg-white hover:text-theme-colored2 transition-colors"
        >
          Reset
        </button>
      </div>
      <div className="w-full px-2.5 mt-4">
        <FormStatus status={status} />
      </div>
    </form>
  );
}
