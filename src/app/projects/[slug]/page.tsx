import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/portfolio/project-detail";
import { moreProjects, profile, projects } from "@/content";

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

  const others = projects.filter(
    (item) => item.detail && item.slug !== project.slug,
  );

  return (
    <main className="mx-auto max-w-3xl px-6 lg:max-w-5xl pt-10 pb-24 sm:px-10 sm:pt-16">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-faint transition-colors hover:text-fg"
      >
        <span aria-hidden>←</span>
        프로젝트 목록
      </Link>
      <ProjectDetailView project={project} />

      {/* 다 읽은 뒤 다른 프로젝트로 바로 넘어갈 수 있게 한다 */}
      <nav
        aria-label="다른 프로젝트"
        className="mt-20 border-t border-line pt-8 lg:mr-[14.5rem]"
      >
        <p className="text-[12px] font-bold tracking-widest text-faint uppercase">
          다른 프로젝트
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/projects/${other.slug}`}
                className="group block rounded-lg border border-line p-4 transition-colors hover:border-faint/60"
              >
                <p className="font-semibold text-fg">
                  {other.title}
                  <span
                    aria-hidden
                    className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-dim">
                  {other.detail?.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        {moreProjects.length > 0 && (
          <Link
            href="/projects/all"
            className="group mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-dim transition-colors hover:text-fg"
          >
            그 밖의 프로젝트 {moreProjects.length}개
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        )}
      </nav>
    </main>
  );
}
