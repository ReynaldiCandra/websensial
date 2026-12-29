import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoSite from "@/components/demo/DemoSite";
import ListingSite from "@/components/demo/ListingSite";
import ClinicSite from "@/components/demo/ClinicSite";
import TravelSite from "@/components/demo/TravelSite";
import InteriorSite from "@/components/demo/InteriorSite";
import ShowroomSite from "@/components/demo/ShowroomSite";
import ResortSite from "@/components/demo/ResortSite";
import SkincareSite from "@/components/demo/SkincareSite";
import ShopSite from "@/components/demo/ShopSite";
import BeautySite from "@/components/demo/BeautySite";
import FitnessSite from "@/components/demo/FitnessSite";
import ElearningSite from "@/components/demo/ElearningSite";
import FashionSite from "@/components/demo/FashionSite";
import { demoSites, getDemoSite } from "@/lib/data/demos";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoSites.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoSite(slug);
  if (!demo) return { title: "Demo tidak ditemukan" };
  const description = `Contoh konsep website ${demo.category} untuk penawaran klien.`;
  return {
    title: `${demo.brand} — Demo ${demo.category} | WEBSENSIAL`,
    description,
    openGraph: {
      title: `${demo.brand} — Demo ${demo.category} | WEBSENSIAL`,
      description,
      images: demo.hero.visual.image ? [{ url: demo.hero.visual.image }] : [],
      type: "website",
    },
    robots: { index: false, follow: false },
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const demo = getDemoSite(slug);
  if (!demo) notFound();

  switch (demo.variant) {
    case "clinic":
      return <ClinicSite data={demo} />;
    case "listing":
      return <ListingSite data={demo} />;
    case "travel":
      return <TravelSite data={demo} />;
    case "interior":
      return <InteriorSite data={demo} />;
    case "showroom":
      return <ShowroomSite data={demo} />;
    case "resort":
      return <ResortSite data={demo} />;
    case "skincare":
      return <SkincareSite data={demo} />;
    case "shop":
      return <ShopSite data={demo} />;
    case "beauty":
      return <BeautySite data={demo} />;
    case "fitness":
      return <FitnessSite data={demo} />;
    case "elearning":
      return <ElearningSite data={demo} />;
    case "fashion":
      return <FashionSite data={demo} />;
    default:
      return <DemoSite data={demo} />;
  }
}
