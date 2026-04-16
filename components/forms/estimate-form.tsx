"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { allServices } from "@/data/services";

export function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form className="surface-card p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="field-label">Name</span>
          <input className="field-shell" name="name" autoComplete="name" required />
        </label>
        <label>
          <span className="field-label">Phone</span>
          <input className="field-shell" name="phone" autoComplete="tel" required />
        </label>
        <label>
          <span className="field-label">Email</span>
          <input
            className="field-shell"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          <span className="field-label">Address</span>
          <input className="field-shell" name="address" autoComplete="street-address" required />
        </label>
        <label>
          <span className="field-label">Service Needed</span>
          <select className="field-shell" name="serviceNeeded" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {allServices.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="field-label">Property Type</span>
          <select className="field-shell" name="propertyType" defaultValue="" required>
            <option value="" disabled>
              Select property type
            </option>
            <option>Residential</option>
            <option>Rental Property</option>
            <option>Small Commercial</option>
          </select>
        </label>
        <label>
          <span className="field-label">Preferred Contact Method</span>
          <select className="field-shell" name="preferredContactMethod" defaultValue="" required>
            <option value="" disabled>
              Select contact method
            </option>
            <option>Phone Call</option>
            <option>Text Message</option>
            <option>Email</option>
          </select>
        </label>
        <label>
          <span className="field-label">Best Time to Reach You</span>
          <input className="field-shell" name="preferredTime" placeholder="Morning, afternoon, evening" />
        </label>
        <label className="md:col-span-2">
          <span className="field-label">Project Details</span>
          <textarea
            className="field-shell min-h-40"
            name="projectDetails"
            placeholder="Tell us about the property, scope of work, gate access, timing, or anything else we should know."
            required
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          Future-ready structure for backend forms, CRM intake, or quote workflow automation.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md border border-accent bg-accent px-6 py-3 text-sm font-semibold text-background"
        >
          Request Estimate
        </button>
      </div>
      {submitted ? (
        <p className="mt-4 text-sm text-accent" aria-live="polite">
          Estimate request captured in the demo UI. Connect this form to your backend when ready.
        </p>
      ) : null}
    </form>
  );
}
