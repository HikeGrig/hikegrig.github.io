import Page from "@/components/Page";
import { meta, personLd } from "@/components/meta";

export const metadata = meta("ru");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd("ru")) }} />
      <Page locale="ru" />
    </>
  );
}
