import { CampaignHero } from "@/components/campaign-hero";
import { Promotions } from "@/components/promotions";
import { ActivityShowcase } from "@/components/home/activity-showcase";
import { BrandStoriesSection } from "@/components/home/brand-stories-section";
import { EverydayKit } from "@/components/home/everyday-kit";
import { InfoBar } from "@/components/home/info-bar";
import { NewArrivals } from "@/components/home/new-arrivals";
import { StoreCta } from "@/components/home/store-cta";
import { getBrands, getProducts } from "@/lib/commerce";

export default async function HomePage() {
  const [products, brands] = await Promise.all([getProducts(), getBrands()]);

  return (
    <>
      <CampaignHero />
      <InfoBar />
      <Promotions />
      <NewArrivals products={products} />
      <ActivityShowcase />
      <EverydayKit products={products} />
      <BrandStoriesSection brands={brands} />
      <StoreCta />
    </>
  );
}
