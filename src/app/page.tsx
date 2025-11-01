import { DemoHeroGeometric } from "@/components/Hero";
import { FeatureDemo } from "@/components/Feature";
import { IconCloudDemo } from "@/components/skills";
import { CustomStyleDemo } from "@/components/text";
import { FeaturesSectionWithHoverEffects } from "@/components/blocks/feature-section-with-hover-effects";
export default function Home() {
  return (
    <main className="relative w-full">
      <DemoHeroGeometric />
      <FeatureDemo />
      <section className="relative w-full py-20 flex items-center justify-center">
        <CustomStyleDemo />
      </section>
      <FeaturesSectionWithHoverEffects />
      <div className="relative w-full min-h-screen bg-[#030303]">
        <IconCloudDemo />
      </div>
    </main>
  );
}
