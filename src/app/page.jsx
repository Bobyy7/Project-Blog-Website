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
    <div className="bg-[#FDF9F1] w-screen h-screen">
      <Header />
      <MainHeader />
      <MainHero />
      <MainTopic />
      <MainCardsHeader />
      <div className="flex">
        <MainCard
          topic="DESIGN"
          time="5 MIN"
          title="On Deliberate Slowness in
Modern Craftsmanship"
          desc="Why the refusal to accelerate manual
precision yields objects that age with…"
          by="ELENA ROSTOVA"
        />
        <MainCard />
        <MainCard />
        <MainCard />
      </div>
      <MainArticle />
      <MainFooter />
      <FooterHeader />
      <Footer />
    </div>
  );
}
