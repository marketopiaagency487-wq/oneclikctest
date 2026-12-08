"use client";
import { useEffect, useRef } from "react";
import { helpers } from "@/lib/helpers";
import { SITE_CONFIG, LEADS_CONFIG } from "@/lib/config";
import { runSite } from "@/lib/site-script";
import { runLeads } from "@/lib/leads-script";
import shots from "@/lib/shots.json";
import siteLogos from "@/lib/site-logos.json";
import logos from "@/lib/logos.json";
import projects from "@/lib/projects.json";

/** بيشغّل سلوك الصفحة (فلاتر، فورمز، ثيم…) مرة واحدة بعد ما الـ HTML يتعرض. */
export default function PageRunner({ page }: { page: "site" | "leads" }) {
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    if (page === "site") runSite(SITE_CONFIG, { shots, logos: siteLogos }, helpers);
    else runLeads(LEADS_CONFIG, { projects, logos }, helpers);
  }, [page]);
  return null;
}
