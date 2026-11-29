// This file: Help request form for collecting support details in a demo environment.
"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import DemoNotice from "@/components/ui/DemoNotice";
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
          <DemoNotice>
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              This form is for demonstration only. We do not store sensitive reports in
              localStorage, console logs, or public files. For real emergencies, seek
              immediate help from appropriate authorities.
            </span>
          </DemoNotice>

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
            <SelectField
              id="help-issue-type"
              label="Type of Issue"
              value={formData.issueType}
              required
              error={errors.issueType}
              onChange={(event) => {
                setFormData({ ...formData, issueType: event.target.value });
                setErrors({ ...errors, issueType: "" });
              }}
            >
              <option value="">Select issue type</option>
              {issueTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </SelectField>
            <SelectField
              id="help-district"
              label="District"
              value={formData.district}
              required
              error={errors.district}
              onChange={(event) => {
                setFormData({ ...formData, district: event.target.value });
                setErrors({ ...errors, district: "" });
              }}
            >
              <option value="">Select district</option>
              {districts.map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
            </SelectField>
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
