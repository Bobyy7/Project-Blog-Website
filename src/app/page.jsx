import { Footer, FooterHeader } from "@/components/footer";
import { Header } from "@/components/header";
import { MainArticle } from "@/components/mainarticle";
import { MainCard, MainCardsHeader } from "@/components/maincards";
import { MainFooter } from "@/components/mainfooter";
import { MainHeader } from "@/components/mainheader";
import { MainHero } from "@/components/mainhero";
import { MainTopic } from "@/components/maintopic";

import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FDF9F1] w-screen min-h-screen">
      <Header />
      <MainHeader />
      <MainHero />
      <MainTopic />
      <MainCardsHeader />
      <div className="flex w-fit m-auto gap-4 py">
        <MainCard
          topic="DESIGN"
          time="5 MIN"
          title="On Deliberate Slowness in
Modern Craftsmanship"
          desc="Why the refusal to accelerate manual
precision yields objects that age with…"
          by="ELENA ROSTOVA"
        />
        <MainCard
          topic="CULTURE"
          time="8 MIN"
          title="The Ephemeral Nature of
Digital Archives"
          desc="Examining bit rot, ephemeral storage
clouds, and our delicate collective…"
          by="MARC CHEN"
        />
        <MainCard
          topic="VISUALS"
          time="4 MIN"
          title="Typography as Ambient
Atmosphere"
          desc="How kerning, ligature weight, and leading
construct the subconscious acoustic…"
          by="ARIA LINDQVIST"
        />
        <MainCard
          topic="TRAVEL"
          time="6 MIN"
          title="Notes from a Hillside Studio
in Kyoto"
          desc="Reflections on timber joints, rainfall
rhythm on copper gutters, and finding…"
          by="JULIAN VANCE"
        />
      </div>
      <MainArticle />
      <MainFooter />
      <FooterHeader />
      <Footer />
    </div>
  );
}
