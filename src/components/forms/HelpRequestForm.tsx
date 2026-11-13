// This file: Help request form for collecting support details in a demo environment.
"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { ShieldAlert } from "lucide-react";
import { isValidPhoneNumber } from "@/lib/utils";

const issueTypes = [
  "Report Violence",
  "Child Protection Concern",
  "Need for Emergency Relief",
  "Access to Healthcare",
  "Rights Violation",
  "Other",
];

const districts = [
  "Dhaka",
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Sylhet",
  "Barisal",
  "Rangpur",
  "Mymensingh",
  "Other",
];

export default function HelpRequestForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    issueType: "",
    district: "",
    situation: "",
    acknowledge: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.fullName.trim() && formData.fullName.trim().length < 2) {
      newErrors.fullName = "If provided, name must be at least 2 characters.";
    }
    if (formData.phone.trim()) {
      if (!isValidPhoneNumber(formData.phone)) {
        newErrors.phone = "Enter a valid phone number.";
      }
    }
    if (!formData.issueType) newErrors.issueType = "Please select the type of issue.";
    if (!formData.district) newErrors.district = "Please select a district.";
    if (!formData.situation.trim()) newErrors.situation = "Please describe your situation.";
    if (!formData.acknowledge) newErrors.acknowledge = "You must acknowledge confidentiality.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validate()) {
      // Sensitive reports must only be sent through a secure, configured referral service.
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      {submitted ? (
        <div role="status" aria-live="polite" className="rounded-lg border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-2 text-xl font-semibold text-blue-900">Request preview ready</h3>
          <p className="mb-3 text-blue-800">
            This portfolio demo did not send or store your request. Do not enter sensitive information here.
          </p>
          <p className="text-sm text-blue-700">
            For a real emergency, please contact local authorities or emergency services
            immediately. If you need urgent assistance, call the national emergency number.
          </p>
          <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setSubmitted(false)}>
            Edit request
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="bg-amber-50 border border-amber-200 rounded-md p-3 text-sm text-amber-800 flex items-start gap-2">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              This form is for demonstration only. We do not store sensitive reports in
              localStorage, console logs, or public files. For real emergencies, seek
              immediate help from appropriate authorities.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Full Name (Optional)"
              value={formData.fullName}
              onChange={(event) => {
                setFormData({ ...formData, fullName: event.target.value });
                setErrors({ ...errors, fullName: "" });
              }}
              error={errors.fullName}
            />
            <InputField
              label="Phone Number (Optional)"
              value={formData.phone}
              onChange={(event) => {
                setFormData({ ...formData, phone: event.target.value });
                setErrors({ ...errors, phone: "" });
              }}
              error={errors.phone}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="help-issue-type" className="mb-1 block text-sm font-medium text-gray-700">
                Type of Issue
              </label>
              <select
                id="help-issue-type"
                value={formData.issueType}
                required
                aria-invalid={errors.issueType ? true : undefined}
                aria-describedby={errors.issueType ? "help-issue-type-error" : undefined}
                onChange={(event) => {
                  setFormData({ ...formData, issueType: event.target.value });
                  setErrors({ ...errors, issueType: "" });
                }}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#006B4F] ${
                  errors.issueType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select issue type</option>
                {issueTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.issueType && <p id="help-issue-type-error" role="alert" className="mt-1 text-sm text-red-600">{errors.issueType}</p>}
            </div>
            <div>
              <label htmlFor="help-district" className="mb-1 block text-sm font-medium text-gray-700">
                District
              </label>
              <select
                id="help-district"
                value={formData.district}
                required
                aria-invalid={errors.district ? true : undefined}
                aria-describedby={errors.district ? "help-district-error" : undefined}
                onChange={(event) => {
                  setFormData({ ...formData, district: event.target.value });
                  setErrors({ ...errors, district: "" });
                }}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#006B4F] ${
                  errors.district ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select district</option>
                {districts.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
              {errors.district && <p id="help-district-error" role="alert" className="mt-1 text-sm text-red-600">{errors.district}</p>}
            </div>
          </div>

          <TextareaField
            label="Describe Your Situation"
            rows={6}
            value={formData.situation}
            onChange={(event) => {
              setFormData({ ...formData, situation: event.target.value });
              setErrors({ ...errors, situation: "" });
            }}
            error={errors.situation}
            placeholder="Please share relevant details safely. Avoid sharing unnecessary sensitive identifiers."
            required
          />

          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={formData.acknowledge}
              aria-invalid={errors.acknowledge ? true : undefined}
              aria-describedby={errors.acknowledge ? "help-acknowledge-error" : undefined}
              onChange={(event) => {
                setFormData({ ...formData, acknowledge: event.target.checked });
                setErrors({ ...errors, acknowledge: "" });
              }}
              className="mt-1"
            />
            <span className="text-sm text-gray-700">
              I understand this is a demonstration form and sensitive reports will not be
              securely delivered in this phase. I acknowledge the confidentiality note.
            </span>
          </label>
          {errors.acknowledge && <p id="help-acknowledge-error" role="alert" className="text-sm text-red-600">{errors.acknowledge}</p>}

          <Button type="submit" variant="secondary" size="lg">
            Preview Request
          </Button>
        </form>
      )}
    </div>
  );
}
