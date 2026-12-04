import Image from "next/image";
import Link from "next/link";
import { moreProjects, projects } from "@/content";
import { Arrow, PortfolioSection, Tags } from "./shared";

export function ProjectsSection() {
  return (
    <PortfolioSection id="projects" index={1}>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li key={project.title}>
            <article className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-faint/60">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="bg-white object-cover"
                  />
                ) : (
                  <div className="flex size-full items-end p-4">
                    <span className="text-4xl leading-tight font-bold tracking-tight text-fg/15">
                      {project.title}
                    </span>
                  </div>
                )}
                {project.live && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1 text-[11px] leading-none font-medium text-white backdrop-blur-sm">
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-emerald-400"
                    />
                    운영 중
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <h3 className="text-lg leading-snug font-semibold text-fg">
                    {project.detail ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`${project.title} 자세히 보기`}
                      >
                        <span className="absolute inset-0 z-10" />
                        {project.title}
                        <span
                          aria-hidden
                          className="ml-1.5 inline-block text-[0.85em] transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    ) : project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} (새 창)`}
                      >
                        <span className="absolute inset-0 z-10" />
                        {project.title}
                        <Arrow />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  {project.badge && (
                    <span className="relative z-20 inline-flex shrink-0 rounded-full bg-fg px-2.5 py-1 text-[11px] leading-none font-semibold text-bg shadow-sm">
                      {project.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-[15px] leading-[1.75] whitespace-pre-line">
                  {project.description}
                </p>
                <Tags
                  tags={project.tags}
                  className="mt-4 gap-1 [&>li]:px-2 [&>li]:text-[11px]"
                />
              </div>
            </article>
          </li>
        ))}
      </ul>

      {moreProjects.length > 0 && (
        <Link
          href="/projects/all"
          className="group mt-6 flex items-center justify-between rounded-xl border border-line px-5 py-4 transition-colors hover:border-faint/60"
        >
          <span>
            <span className="font-semibold text-fg">그 밖의 프로젝트</span>
            <span className="ml-2 text-[13px] text-faint">
              {moreProjects.map((project) => project.title).join(" · ")}
            </span>
          </span>
          <span
            aria-hidden
            className="ml-3 shrink-0 text-fg transition-transform duration-200 group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      )}
    </PortfolioSection>
  );
}
