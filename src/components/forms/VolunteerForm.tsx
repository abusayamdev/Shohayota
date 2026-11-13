// This file: Volunteer intake form used to capture interest in a demo UI.
"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidPhoneNumber } from "@/lib/utils";

const interestAreas = [
  "Community Outreach",
  "Event Support",
  "Content & Media",
  "Skills Training",
  "Healthcare",
  "Education",
  "Other",
];

export default function VolunteerForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    areaOfInterest: "",
    reason: "",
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
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!isValidPhoneNumber(formData.phone)) {
      newErrors.phone = "Enter a valid phone number.";
    }
    if (!formData.areaOfInterest) newErrors.areaOfInterest = "Please select an area of interest.";
    if (!formData.reason.trim()) newErrors.reason = "Tell us why you want to volunteer.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validate()) {
      // Keep the preview honest until an application API has been configured.
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      {submitted ? (
        <div role="status" aria-live="polite" className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <h3 className="mb-2 text-xl font-semibold text-emerald-900">Application preview ready</h3>
          <p className="text-emerald-800">
            Thank you, {formData.fullName}. This portfolio demo does not send or save applications.
          </p>
          <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setSubmitted(false)}>
            Edit application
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Phone Number"
              value={formData.phone}
              onChange={(event) => {
                setFormData({ ...formData, phone: event.target.value });
                setErrors({ ...errors, phone: "" });
              }}
              error={errors.phone}
              required
            />
            <div>
              <label htmlFor="volunteer-interest" className="mb-1 block text-sm font-medium text-gray-700">
                Area of Interest
              </label>
              <select
                id="volunteer-interest"
                value={formData.areaOfInterest}
                aria-invalid={errors.areaOfInterest ? true : undefined}
                aria-describedby={errors.areaOfInterest ? "volunteer-interest-error" : undefined}
                onChange={(event) => {
                  setFormData({ ...formData, areaOfInterest: event.target.value });
                  setErrors({ ...errors, areaOfInterest: "" });
                }}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#006B4F] ${
                  errors.areaOfInterest ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select an area</option>
                {interestAreas.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
              {errors.areaOfInterest && <p id="volunteer-interest-error" role="alert" className="mt-1 text-sm text-red-600">{errors.areaOfInterest}</p>}
            </div>
          </div>
          <TextareaField
            label="Why do you want to volunteer?"
            rows={5}
            value={formData.reason}
            onChange={(event) => {
              setFormData({ ...formData, reason: event.target.value });
              setErrors({ ...errors, reason: "" });
            }}
            error={errors.reason}
            placeholder="Share your motivation, skills, and availability..."
            required
          />
          <Button type="submit" variant="secondary" size="lg">
            Preview Application
          </Button>
        </form>
      )}
    </div>
  );
}
