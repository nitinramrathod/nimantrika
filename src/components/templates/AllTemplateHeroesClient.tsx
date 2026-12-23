"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CATEGORY_LABELS, TEMPLATE_REGISTRY } from "@/templates/registry";
import { TemplateHeroPreviewCard } from "@/components/landing/TemplateHeroPreviewCard";

const FILTER_CATEGORIES = [
  "all",
  "wedding",
  "engagement",
  "reception",
  "haldi",
  "housewarming",
  "birthday",
  "other",
];

export function AllTemplateHeroesClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [previewOverrides, setPreviewOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/templates/previews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.previews) setPreviewOverrides(json.previews);
      })
      .catch(() => {});
  }, []);

  const filtered =
    selectedCategory === "all"
      ? TEMPLATE_REGISTRY
      : TEMPLATE_REGISTRY.filter((t) =>
          t.categories.includes(selectedCategory as never)
        );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
        <div>
          <Link
            href="/#template-heroes"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-royal)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <h1 className="mt-3 font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            All Template Hero Galleries
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Explore the live hero section of every Nimantrika invitation suite.
            Move your cursor over any card to preview interactive depth.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#8B1E24] text-white shadow-sm"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--accent-gold)]"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template, idx) => {
          const isBig = idx % 6 === 0;
          return (
            <TemplateHeroPreviewCard
              key={template.id}
              template={template}
              overrideImageUrl={previewOverrides[template.id]}
              featured={isBig}
              className={isBig ? "lg:col-span-2 lg:row-span-2" : ""}
            />
          );
        })}
      </div>
    </div>
  );
}
