import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { moreProjects, profile, projects } from "@/content";

const title = `프로젝트 · ${profile.name}`;
const description = "대표 프로젝트 외에 진행한 프로젝트 목록";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function AllProjectsPage() {
  const featured = projects.filter((project) => project.detail);

  return (
    <main className="mx-auto max-w-3xl px-6 pt-10 pb-24 text-dim sm:px-10 sm:pt-16">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-faint transition-colors hover:text-fg"
      >
        <span aria-hidden>←</span>
        프로젝트 목록
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-fg">
        그 밖의 프로젝트
      </h1>
      <p className="mt-2 text-[15px]">
        대표 프로젝트 외에 진행한 프로젝트 {moreProjects.length}개입니다.
      </p>

      <ul className="mt-8 border-t border-line">
        {moreProjects.map((project) => (
          <li
            key={project.title}
            className="group relative flex flex-col gap-4 border-b border-line py-6 sm:flex-row sm:gap-6"
          >
            {project.image && (
              <div
                className={`w-full shrink-0 self-start overflow-hidden rounded-md border border-line transition-colors group-hover:border-faint/60 sm:w-44 ${
                  project.image.endsWith(".svg") ? "bg-bg" : "bg-white"
                }`}
              >
                <Image
                  src={project.image}
                  alt=""
                  width={640}
                  height={400}
                  sizes="(min-width: 640px) 176px, 100vw"
                  className={`h-auto w-full ${
                    project.image.endsWith(".svg") ? "diagram" : ""
                  }`}
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h2 className="text-[17px] font-semibold text-fg">
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} ${project.link.label} (새 창)`}
                    >
                      {/* 줄 어디를 눌러도 열리게 한다 */}
                      <span className="absolute inset-0" />
                      {project.title}
                      <span
                        aria-hidden
                        className="ml-1 inline-block text-[0.85em] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h2>
                <p className="text-[13px] text-faint">
                  {[project.period, project.meta].filter(Boolean).join(" · ")}
                </p>
              </div>
              <p className="mt-2 text-[15px] leading-[1.8]">
                {project.description}
              </p>
              <p className="mt-2 text-[13px] text-faint">
                {project.tags.join(" · ")}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <nav aria-label="대표 프로젝트" className="mt-16">
        <p className="text-[12px] font-bold tracking-widest text-faint uppercase">
          대표 프로젝트
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block h-full rounded-lg border border-line p-4 transition-colors hover:border-faint/60"
              >
                <p className="font-semibold text-fg">
                  {project.title}
                  <span
                    aria-hidden
                    className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed">
                  {project.detail?.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
