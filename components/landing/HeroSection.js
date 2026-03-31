"use client";

import Image from "next/image";
import { ArrowRight, Shield, MessageSquare, Globe } from "lucide-react";
import Button from "@/components/ui/Button";
import { useTranslation } from "@/context/LanguageContext";
import { useApp } from "@/context/AppContext";

export default function HeroSection() {
  const { t } = useTranslation();
  const { navigateTo } = useApp();

  const features = [
    {
      icon: MessageSquare,
      title: t("landing.feature1.title"),
      desc: t("landing.feature1.desc"),
    },
    {
      icon: Shield,
      title: t("landing.feature2.title"),
      desc: t("landing.feature2.desc"),
    },
    {
      icon: Globe,
      title: t("landing.feature3.title"),
      desc: t("landing.feature3.desc"),
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center bg-linear-to-b from-white via-primary-50/30 to-primary-50/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-400/20 rounded-full blur-2xl scale-150" />
              <Image
                src="/images/angel-logo.svg"
                alt="Ainsurance Angel"
                width={100}
                height={100}
                priority
                className="relative"
              />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {t("app.tagline")}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("app.subtitle")}
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            onClick={() => navigateTo("chat")}
            className="text-lg px-10 py-4"
          >
            {t("landing.cta")}
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-2xl hover:bg-primary-50/50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Ainsurance. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
