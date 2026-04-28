import NavBar from "@/components/Client/NavBar";
import SustainableRetreat from "@/components/Client/SustainableRetreat";
import Services from "@/sections/Services";
import Footer from "@/sections/Footer/Server";
import Form from "@/sections/Form";
import Hero from "@/sections/Hero";
import Introduction from "@/sections/Introduction";

export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Services />
      <SustainableRetreat />
      <Form />
      <Footer />
      <NavBar />
    </main>
  );
}
