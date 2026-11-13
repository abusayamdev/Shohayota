// This file: Newsletter signup component for visitor email collection.
"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { isValidEmail } from "@/lib/utils";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPreview, setIsPreview] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail(email.trim())) {
      setMessage("Enter a valid email address.");
      setIsPreview(false);
      return;
    }

    // Newsletter collection is not connected to a mailing-list service.
    setMessage("This portfolio demo does not subscribe or store email addresses.");
    setIsPreview(true);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className="mb-2 block text-sm font-medium">
        Newsletter preview
      </label>
      <div className="flex">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage("");
            setIsPreview(false);
          }}
          placeholder="Your email"
          aria-invalid={message && !isPreview ? true : undefined}
          aria-describedby={message ? "newsletter-message" : undefined}
          className="min-w-0 flex-1 rounded-l-md px-3 py-2 text-sm text-gray-900"
        />
        <button
          type="submit"
          aria-label="Preview newsletter signup"
          className="rounded-r-md bg-[#FF8A00] px-4 py-2 hover:bg-[#e67a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Mail aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      {message && (
        <p
          id="newsletter-message"
          role={isPreview ? "status" : "alert"}
          className={`mt-2 text-xs ${isPreview ? "text-emerald-100" : "text-amber-200"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
