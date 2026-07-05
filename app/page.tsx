import BookTrial from "@/components/sections/BookTrial";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import FAQ from "@/components/sections/FAQ";
import Gallery from "@/components/sections/Gallery";
import SuccessStories from "@/components/sections/SuccessStories";
import ExpertTrainers from "@/components/sections/ExpertTrainers";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import MembershipPlans from "@/components/sections/MembershipPlans";
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <WhyChooseUs />
      <MembershipPlans />
      <ExpertTrainers />
      <SuccessStories />
      <Gallery />
      <BookTrial />
      <FAQ />
      <Contact />
<Footer />
    </main>
  );
}