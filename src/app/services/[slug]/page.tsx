import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "../../content";
import { DocPage, docMetadata } from "../../DocPage";

export const dynamicParams = false;
const find = (slug: string) => SERVICES.find((d) => d.path === "/services/" + slug);

export function generateStaticParams() {
  return SERVICES.map((d) => ({ slug: d.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const d = find((await params).slug);
  return d ? docMetadata(d) : {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const d = find((await params).slug);
  if (!d) notFound();
  return <DocPage d={d} />;
}
