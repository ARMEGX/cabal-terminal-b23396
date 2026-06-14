import type { Metadata } from "next";
import "@/lib/landing/tokens.css";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import ScanModes from "@/components/landing/ScanModes";
import ProjectCards from "@/components/landing/ProjectCards";
import DetailDrawer from "@/components/landing/DetailDrawer";
import AIAgent from "@/components/landing/AIAgent";
import FilterControls from "@/components/landing/FilterControls";
import TerminalCTA from "@/components/landing/TerminalCTA";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "CABAL Terminal — AI Token Intelligence for Solana & Base",
  description:
    "Rank token projects by risk, R:R ratio, and execution readiness. AI-augmented scanning for Solana and Base chains.",
  openGraph: {
    title: "CABAL Terminal — AI Token Intelligence for Solana & Base",
    description:
      "Rank token projects by risk, R:R ratio, and execution readiness.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "CABAL Terminal — AI Token Intelligence for Solana & Base",
    description:
      "Rank token projects by risk, R:R ratio, and execution readiness."}};

export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ScanModes />
        <ProjectCards />
        <DetailDrawer />
        <AIAgent />
        <FilterControls />
        <TerminalCTA />
      </main>
      <Footer />
    </>
  );
}
