import Link from "next/link";
import { site, stats } from "@/data/site";
import { programs } from "@/data/programs";
import { projects } from "@/data/projects";
import { posts } from "@/data/news";
import SectionTitle from "@/components/SectionTitle";
import ProgramCard from "@/components/ProgramCard";
import ProjectCard from "@/components/ProjectCard";
import NewsCard from "@/components/NewsCard";
import HeroCarousel from "@/components/HeroCarousel";
import CountUp from "@/components/CountUp";

// The home page. It is just a list of sections, from top to bottom.
export default function HomePage() {
  const ongoing = projects.filter((p) => p.status === "Ongoing");
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      {/* 1. HERO: sliding banner (edit the slides in data/hero.ts) */}
      <HeroCarousel />

      {/* 2. BIG NUMBERS */}
      <section className="bg-brand-900 py-12 text-white">
        <div className="container-page grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-5xl font-bold text-brand-500">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-brand-100">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MISSION */}
      <section className="container-page py-20">
        <SectionTitle label="Our mission" title="Empowering communities to grow" />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">{site.mission}</p>
        <Link href="/about" className="mt-6 inline-block font-semibold text-brand-500">
          Learn more about us →
        </Link>
      </section>

      {/* 4. AREAS OF FOCUS */}
      <section className="bg-brand-50 py-20">
        <div className="container-page">
          <SectionTitle label="What we do" title="Our areas of focus" center />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <ProgramCard key={p.title} title={p.title} text={p.text} icon={p.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ONGOING PROJECTS */}
      <section className="container-page py-20">
        <SectionTitle label="Our work today" title="Ongoing projects" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ongoing.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
        <Link href="/projects" className="mt-8 inline-block font-semibold text-brand-500">
          See all projects →
        </Link>
      </section>

      {/* 6. LATEST NEWS */}
      <section className="bg-brand-50 py-20">
        <div className="container-page">
          <SectionTitle label="News" title="Latest from KAF" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="bg-brand-500 py-16 text-center text-white">
        <div className="container-page">
          <h2 className="text-3xl font-bold md:text-4xl">Help a child, youth or woman grow</h2>
          <p className="mx-auto mt-4 max-w-xl">
            Your gift or your time can change a life in Kano, Kwara and Yobe.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900">
              Donate
            </Link>
            <Link href="/volunteer" className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold">
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}