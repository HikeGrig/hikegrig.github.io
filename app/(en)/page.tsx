import Page from "@/components/Page";
import { meta, personLd } from "@/components/meta";

export const metadata = meta("en");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd("en")) }} />
      <Page locale="en" />
    </>
  );
}
