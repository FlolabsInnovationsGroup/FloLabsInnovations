import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { pageGraph, pageMetadata } from "../../lib/seo";
import { pages } from "../../lib/pages";

export const metadata: Metadata = pageMetadata(pages.animalVocalization);

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={pageGraph(pages.animalVocalization)} />
      {children}
    </>
  );
}
