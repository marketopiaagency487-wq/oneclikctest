import { siteHtml } from "@/lib/site-html";
import PageRunner from "@/components/PageRunner";

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: siteHtml }} />
      <PageRunner page="site" />
    </>
  );
}
