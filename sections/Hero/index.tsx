import HeroClient from "./Client";
import HeroServer from "./Server";

export default function HeroWrapper() {
  return (
    <div className="relative bg-[#0F172A]">
      <HeroClient />
      <HeroServer />
    </div>
  );
}
