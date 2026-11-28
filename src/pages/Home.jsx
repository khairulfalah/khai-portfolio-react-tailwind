import { Link } from "react-router-dom";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillSection } from "../components/SkillsSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectSection } from "../components/ProjectSection";
import { CertificationSection } from "../components/CertificationSection";
import { ContactSection } from "../components/ContactSection";
import { SectionTitle } from "../components/SectionTitle";
import { BlogCard } from "../components/BlogCard";
import { sortedPosts } from "../data/posts";

export const Home = () => (
  <>
    <HeroSection />
    <AboutSection />
    <SkillSection />
    <ExperienceSection />
    <ProjectSection />
    <CertificationSection />
    <section id="blog-preview" className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle>Tulisan terbaru</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {sortedPosts().slice(0, 4).map((p) => <BlogCard key={p.slug} post={p} />)}
      </div>
      <Link to="/blog" className="mt-6 inline-block text-sm text-primary hover:underline">Lihat semua artikel</Link>
    </section>
    <ContactSection />
  </>
);
