import type { Metadata } from "next";
import { leadsHtml } from "@/lib/leads-html";
import PageRunner from "@/components/PageRunner";

export const metadata: Metadata = {
  title: "الليد بكام؟ — one click",
  description: "سعر الليد وتكلفة البيعة المتوقعة لمشروعات العقارات في مصر على جوجل وميتا.",
};

export default function Leads() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: leadsHtml }} />
      <PageRunner page="leads" />
    </>
  );
}
