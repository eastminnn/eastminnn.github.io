import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/portfolio/project-detail";
import { profile, projects } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => project.detail)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project?.detail) return {};

  const title = `${project.title} · ${profile.name}`;
  return {
    title,
    description: project.detail.summary,
    openGraph: { title, description: project.detail.summary },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project?.detail) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 lg:max-w-5xl pt-10 pb-24 sm:px-10 sm:pt-16">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-faint transition-colors hover:text-fg"
      >
        <span aria-hidden>←</span>
        {profile.name}
      </Link>
      <ProjectDetailView project={project} />
    </main>
  );
}
