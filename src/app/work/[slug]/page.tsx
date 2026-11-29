import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES } from "../../content";
import { DocPage, docMetadata } from "../../DocPage";

export const dynamicParams = false;
const find = (slug: string) => CASES.find((d) => d.path === "/work/" + slug);

export function generateStaticParams() {
  return CASES.map((d) => ({ slug: d.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const d = find((await params).slug);
  return d ? docMetadata(d) : {};
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const d = find((await params).slug);
  if (!d) notFound();
  return <DocPage d={d} />;
}
