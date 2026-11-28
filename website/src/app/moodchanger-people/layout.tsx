import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { pageGraph, pageMetadata } from "../../lib/seo";
import { pages } from "../../lib/pages";

export const metadata: Metadata = pageMetadata(pages.moodchangerPeople);

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={pageGraph(pages.moodchangerPeople)} />
      {children}
    </>
  );
}
