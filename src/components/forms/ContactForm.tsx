// This file: Contact form with local validation and user-friendly feedback states.
"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { isValidEmail } from "@/lib/utils";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validate()) {
      // This preview does not send or store the message; connect a server action before production use.
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      {submitted ? (
        <div role="status" aria-live="polite" className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <h3 className="mb-2 text-xl font-semibold text-emerald-900">Message preview ready</h3>
          <p className="text-emerald-800">
            Thank you, {formData.fullName}. This portfolio demo does not send or save messages.
          </p>
          <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setSubmitted(false)}>
            Edit message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              value={formData.fullName}
              onChange={(event) => {
                setFormData({ ...formData, fullName: event.target.value });
                setErrors({ ...errors, fullName: "" });
              }}
              error={errors.fullName}
              required
            />
            <InputField
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(event) => {
                setFormData({ ...formData, email: event.target.value });
                setErrors({ ...errors, email: "" });
              }}
              error={errors.email}
              required
            />
          </div>
          <InputField
            label="Subject"
            value={formData.subject}
            onChange={(event) => {
              setFormData({ ...formData, subject: event.target.value });
              setErrors({ ...errors, subject: "" });
            }}
            error={errors.subject}
            required
          />
          <TextareaField
            label="Your Message"
            rows={6}
            value={formData.message}
            onChange={(event) => {
              setFormData({ ...formData, message: event.target.value });
              setErrors({ ...errors, message: "" });
            }}
            error={errors.message}
            required
          />
          <Button type="submit" variant="secondary" size="lg">
            Preview Message
          </Button>
        </form>
      )}
    </div>
  );
}
