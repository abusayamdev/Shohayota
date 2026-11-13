// This file: Donation widget for selecting a giving amount in a demo-only flow.
"use client";

import { useState } from "react";
import { AlertCircle, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";

const presetAmounts = [500, 1000, 2500, 5000];
const paymentMethods = ["bKash", "Nagad", "Rocket", "Bank Transfer", "Card"];

export default function DonationWidget() {
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!Number.isSafeInteger(effectiveAmount) || effectiveAmount <= 0) {
      setError("Enter a whole amount of at least ৳1 using standard digits.");
      setSubmitted(false);
      return;
    }
    setError("");
    // A payment provider is intentionally not simulated; this only previews the selected amount.
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <Heart className="w-6 h-6 text-[#FF8A00]" />
        <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-md p-3 text-sm text-amber-800 mb-6 flex items-start gap-2">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
        <span>
          <strong>Demo only:</strong> This is a frontend demonstration. No payment is
          processed and no payment details are collected. A real payment gateway will be
          integrated later.
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Donation type */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-2">Donation Type</p>
          <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setDonationType("one-time");
                setSubmitted(false);
              }}
              aria-pressed={donationType === "one-time"}
              className={`py-2 rounded-md text-sm font-medium transition-colors ${
                donationType === "one-time" ? "bg-white shadow text-[#006B4F]" : "text-gray-600"
              }`}
            >
              One-Time Donation
            </button>
            <button
              type="button"
              onClick={() => {
                setDonationType("monthly");
                setSubmitted(false);
              }}
              aria-pressed={donationType === "monthly"}
              className={`py-2 rounded-md text-sm font-medium transition-colors ${
                donationType === "monthly" ? "bg-white shadow text-[#006B4F]" : "text-gray-600"
              }`}
            >
              Monthly Donation
            </button>
          </div>
        </div>

        {/* Amounts */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-2">Select Amount</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setAmount(preset);
                  setCustomAmount("");
                  setSubmitted(false);
                  setError("");
                }}
                aria-pressed={!customAmount && amount === preset}
                className={`py-3 rounded-md border font-semibold transition-colors ${
                  !customAmount && amount === preset
                    ? "bg-[#006B4F] text-white border-[#006B4F]"
                    : "bg-white text-gray-800 border-gray-300 hover:border-[#006B4F]"
                }`}
              >
                ৳{preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Custom amount */}
        <div className="mb-6">
          <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-700 mb-2">
            Custom Amount (৳)
          </label>
          <input
            id="custom-amount"
            type="number"
            min="1"
            step="1"
            value={customAmount}
            onChange={(event) => {
              setCustomAmount(event.target.value);
              setError("");
              setSubmitted(false);
            }}
            placeholder="Enter amount"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "donation-amount-error" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#006B4F]"
          />
        </div>

        <div className="bg-green-50 rounded-md p-4 mb-6">
          <p className="text-sm text-gray-600">
            {donationType === "one-time" ? "One-time donation" : "Monthly donation"}
          </p>
          <p className="text-3xl font-bold text-[#006B4F]">
            ৳{(effectiveAmount || 0).toLocaleString()}
            {donationType === "monthly" && <span className="text-base font-normal text-gray-500">/month</span>}
          </p>
        </div>

        {error && <p id="donation-amount-error" role="alert" className="mb-4 text-sm text-red-600">{error}</p>}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Preview Donation
        </Button>

        {submitted && (
          <div role="status" aria-live="polite" className="mt-4 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            Donation preview: ৳{effectiveAmount.toLocaleString()}
            {donationType === "monthly" ? " per month" : ""}. No payment was taken and this selection was not saved.
          </div>
        )}
      </form>

      {/* Payment methods placeholder */}
      <div className="mt-8 pt-6 border-t">
        <p className="text-sm font-medium text-gray-700 mb-3">Payment Methods (coming soon)</p>
        <div className="flex flex-wrap gap-2">
          {paymentMethods.map((method) => (
            <span
              key={method}
              className="px-3 py-1.5 bg-gray-100 text-gray-500 rounded-md text-sm"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
