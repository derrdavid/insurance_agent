"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import FormField from "./FormField";
import { useTranslation } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useApp } from "@/context/AppContext";
import Button from "@/components/ui/Button";

const initialFormData = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  zip: "",
  country: "",
  policyType: "",
  startDate: "",
  notes: "",
};

export default function InsuranceForm() {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const { navigateTo, addMessage, selectedContract } = useApp();

  // Pre-fill form based on selected contract
  const initialData = {
    ...initialFormData,
    policyType: selectedContract?.type || "",
    firstName: selectedContract?.customer?.split(" ")[0] || "",
    lastName: selectedContract?.customer?.split(" ").slice(1).join(" ") || "",
  };

  const [formData, setFormData] = useState(initialData);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const policyOptions = [
    { value: "health", label: t("form.policy_health") },
    { value: "life", label: t("form.policy_life") },
    { value: "auto", label: t("form.policy_auto") },
    { value: "home", label: t("form.policy_home") },
    { value: "travel", label: t("form.policy_travel") },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If webhook is configured, submit there
    if (settings.webhookUrl) {
      try {
        await fetch(settings.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "form_submission",
            data: formData,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (error) {
        console.error("Form submit error:", error);
      }
    }

    // Notify in chat
    addMessage({
      role: "system",
      content: t("form.success"),
    });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Form Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gray-50 flex items-center gap-3">
        <button
          onClick={() => navigateTo("chat")}
          className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors text-gray-500"
          title={t("form.back_to_chat")}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h3 className="text-sm font-semibold text-gray-700">
          📋 {t("form.title")}
        </h3>
      </div>

      {/* Form Body */}
      <div className="flex-1 overflow-y-auto p-4 chat-scroll">
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
          {/* Personal Details Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary-700 uppercase tracking-wide border-b border-primary-100 pb-2">
              {t("form.personal_details")}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label={t("form.first_name")}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <FormField
                label={t("form.last_name")}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <FormField
              label={t("form.date_of_birth")}
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />

            <FormField
              label={t("form.email")}
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <FormField
              label={t("form.phone")}
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />

            <FormField
              label={t("form.address")}
              name="address"
              value={formData.address}
              onChange={handleChange}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label={t("form.city")}
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
              <FormField
                label={t("form.zip")}
                name="zip"
                value={formData.zip}
                onChange={handleChange}
              />
            </div>

            <FormField
              label={t("form.country")}
              name="country"
              value={formData.country}
              onChange={handleChange}
            />
          </div>

          {/* Policy Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-primary-700 uppercase tracking-wide border-b border-primary-100 pb-2">
              {t("form.policy_section")}
            </h4>

            <FormField
              label={t("form.policy_type")}
              name="policyType"
              type="select"
              value={formData.policyType}
              onChange={handleChange}
              options={policyOptions}
              required
            />

            <FormField
              label={t("form.start_date")}
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              required
            />

            <FormField
              label={t("form.notes")}
              name="notes"
              type="textarea"
              value={formData.notes}
              onChange={handleChange}
              placeholder={t("form.notes")}
            />
          </div>

          {/* Submit */}
          <div className="pt-2 pb-6">
            {submitted ? (
              <div className="flex items-center justify-center gap-2 py-3 text-primary-600 font-medium">
                <CheckCircle className="w-5 h-5" />
                {t("form.success")}
              </div>
            ) : (
              <Button type="submit" className="w-full" size="lg">
                {t("form.submit")}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
