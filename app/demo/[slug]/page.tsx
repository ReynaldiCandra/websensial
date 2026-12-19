import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoSite from "@/components/demo/DemoSite";
import { demoSites, getDemoSite } from "@/lib/data/demos";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoSites.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoSite(slug);
  if (!demo) return { title: "Demo tidak ditemukan" };
  return {
    title: `${demo.brand} — Demo ${demo.category} | WEBSENSIAL`,
    description: `Contoh konsep website ${demo.category} untuk penawaran klien.`,
    robots: { index: false, follow: false },
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const demo = getDemoSite(slug);
  if (!demo) notFound();

  return <DemoSite data={demo} />;
}
