import Image from "next/image";
import type { ReactNode } from "react";
import type {
  Capacity,
  DataTable,
  Figure,
  Project,
  Troubleshooting,
} from "@/content";
import { LiveBadge, Tags } from "./shared";

export function ProjectDetailView({ project }: { project: Project }) {
  if (!project.detail) return null;
  const { detail } = project;

  const toc = tocItems(project);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-14">
      <article className="min-w-0 text-dim">
        {project.image && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              {project.title}
            </h1>
            {project.live && <LiveBadge />}
            {project.badge && (
              <span className="rounded-full bg-fg px-2.5 py-1 text-[11px] leading-none font-semibold text-bg">
                {project.badge}
              </span>
            )}
          </div>
          <p className="mt-2 text-[17px] text-fg/85">{detail.summary}</p>
          <p className="mt-3 text-[13px] text-faint">
            {[detail.role, detail.period].filter(Boolean).join(" · ")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
            {projectLinks(project).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-fg/85 hover:text-fg"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <Tags tags={project.tags} className="mt-6 gap-2" />
        </header>

        {detail.highlights && detail.highlights.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {detail.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-line bg-card px-4 py-3"
              >
                <dt className="text-[12px] text-faint">{item.label}</dt>
                <dd className="mt-1 text-[17px] font-bold text-fg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <DetailSection id="overview" title="개요">
          <p className="text-[15px] leading-[1.85]">{detail.overview}</p>
          {detail.figure && <FigureImage figure={detail.figure} />}
        </DetailSection>

        {detail.tasks && detail.tasks.length > 0 && (
          <DetailSection id="tasks" title="맡은 일">
            <ul className="space-y-2 text-[15px] leading-[1.7]">
              {detail.tasks.map((task) => (
                <li key={task} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.7em] size-1 shrink-0 rounded-full bg-faint"
                  />
                  {task}
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {detail.capacity && (
          <DetailSection
            id="capacity"
            title={detail.capacity.title ?? "설계 기준과 예상 부하"}
          >
            <CapacityBlock capacity={detail.capacity} />
          </DetailSection>
        )}

        {detail.flow && (
          <DetailSection id="flow" title={detail.flow.title}>
            <ol className="space-y-2 text-[15px] leading-[1.7]">
              {detail.flow.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-[0.2em] grid size-5 shrink-0 place-items-center rounded-full bg-fg/10 text-[11px] font-semibold text-fg">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <ul className="mt-5 space-y-3">
              {detail.flow.reasons.map((reason) => (
                <li
                  key={reason.title}
                  className="rounded-xl border border-line bg-card px-5 py-4"
                >
                  <p className="text-[15px] font-semibold text-fg">
                    {reason.title}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.75]">
                    {reason.description}
                  </p>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {detail.areas?.map((area, areaIndex) => (
          <AreaSection
            key={area.title}
            id={`area-${areaIndex + 1}`}
            number={areaIndex + 1}
            title={area.title}
          >
            {area.design && (
              <p className="text-[15px] leading-[1.85]">{area.design}</p>
            )}
            {area.decisions && area.decisions.length > 0 && (
              <ul
                className={`mt-5 grid gap-3 ${area.decisions.length > 1 ? "sm:grid-cols-2" : ""}`}
              >
                {area.decisions.map((decision) => (
                  <li
                    key={decision.choice}
                    className="rounded-xl border border-line bg-card px-5 py-4"
                  >
                    <p className="text-[15px] font-semibold text-fg">
                      {decision.choice}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.75]">
                      {decision.reason}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            {area.figures && <FigureGrid figures={area.figures} />}
            {area.capacity && (
              <div className="mt-5">
                <CapacityBlock capacity={area.capacity} />
              </div>
            )}
            {area.troubleshooting && area.troubleshooting.length > 0 && (
              <ol className="mt-5 space-y-5">
                {area.troubleshooting.map((item) => (
                  <TroubleshootingCard key={item.title} item={item} />
                ))}
              </ol>
            )}
            {area.notes && area.notes.length > 0 && (
              <ul className="mt-5 space-y-3">
                {area.notes.map((note) => (
                  <li
                    key={note.title}
                    className="rounded-xl border border-line px-5 py-4"
                  >
                    <p className="text-[15px] font-semibold text-fg">
                      {note.title}
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.75]">
                      {note.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </AreaSection>
        ))}

        {detail.designPoints && detail.designPoints.length > 0 && (
          <DetailSection id="design-points" title="설계 포인트">
            <ul className="space-y-3">
              {detail.designPoints.map((point) => (
                <li
                  key={point.title}
                  className="rounded-xl border border-line bg-card px-5 py-4"
                >
                  <p className="text-[15px] font-semibold text-fg">
                    {point.title}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.75]">
                    {point.description}
                  </p>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {detail.troubleshooting.length > 0 && (
          <DetailSection id="troubleshooting" title="문제 해결">
            <ol className="space-y-5">
              {detail.troubleshooting.map((item) => (
                <TroubleshootingCard key={item.title} item={item} />
              ))}
            </ol>
          </DetailSection>
        )}
      </article>
      <aside className="hidden lg:block">
        <nav aria-label="목차" className="sticky top-16">
          <p className="mb-3 text-[11px] font-bold tracking-widest text-faint uppercase">
            목차
          </p>
          <ol className="space-y-2 border-l border-line">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="-ml-px block border-l border-transparent pl-3 text-[13px] leading-snug text-faint transition-colors hover:border-fg hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </div>
  );
}

type TocItem = { id: string; label: string };

// 페이지에 실제로 그려지는 구역만, 그려지는 순서대로 목차에 넣는다.
function tocItems(project: Project): TocItem[] {
  const detail = project.detail!;
  const items: TocItem[] = [{ id: "overview", label: "개요" }];
  if (detail.tasks?.length) items.push({ id: "tasks", label: "맡은 일" });
  if (detail.capacity)
    items.push({
      id: "capacity",
      label: detail.capacity.title ?? "설계 기준과 예상 부하",
    });
  if (detail.flow) items.push({ id: "flow", label: detail.flow.title });
  detail.areas?.forEach((area, index) =>
    items.push({ id: `area-${index + 1}`, label: area.title }),
  );
  if (detail.designPoints?.length)
    items.push({ id: "design-points", label: "설계 포인트" });
  if (detail.troubleshooting.length)
    items.push({ id: "troubleshooting", label: "문제 해결" });
  return items;
}

// 서비스 링크가 있으면 GitHub보다 먼저 보여준다.
function projectLinks({ href, links = [] }: Project) {
  const [first, ...rest] = links;
  const github = href ? [{ label: "GitHub", href }] : [];
  return first ? [first, ...github, ...rest] : github;
}

function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-16">
      <h2 className="mb-4 text-xs font-bold tracking-widest text-fg uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

// 프로젝트를 영역별로 나눠 보여줄 때 쓰는 큰 제목 구역.
function AreaSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-16 border-t border-line pt-10">
      <h2 className="mb-4 flex items-baseline gap-3 text-xl font-bold tracking-tight text-fg">
        <span className="text-[15px] font-semibold text-faint tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

const steps = [
  ["문제", "problem"],
  ["원인", "cause"],
  ["선택", "solution"],
  ["결과", "result"],
] as const;

function TroubleshootingCard({ item }: { item: Troubleshooting }) {
  return (
    <li className="rounded-xl border border-line bg-card p-5 sm:p-6">
      <p className="text-[12px] font-semibold text-faint">트러블슈팅</p>
      <p className="mt-1 text-[16px] leading-snug font-semibold text-fg">
        {item.title}
      </p>
      {item.metric && (
        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg bg-surface px-4 py-3">
          <span className="text-[13px] text-faint">{item.metric.label}</span>
          <span className="text-xl font-semibold text-faint line-through decoration-1">
            {item.metric.before}
          </span>
          <span aria-hidden className="text-faint">
            →
          </span>
          <span className="text-2xl font-bold text-fg">
            {item.metric.after}
          </span>
        </div>
      )}
      <dl className="mt-4 space-y-3 text-[14.5px] leading-[1.75]">
        {steps.map(([label, key]) => (
          <div
            key={key}
            className="grid gap-1 sm:grid-cols-[3.5rem_1fr] sm:gap-3"
          >
            <dt
              className={`text-[13px] font-semibold ${key === "result" ? "text-fg" : "text-faint"}`}
            >
              {label}
            </dt>
            <dd className={key === "result" ? "text-fg/90" : undefined}>
              {item[key]}
            </dd>
          </div>
        ))}
      </dl>
      {item.table && <DataTableView table={item.table} />}
      {item.figure && (
        <div className="sm:max-w-md">
          <FigureImage figure={item.figure} />
        </div>
      )}
    </li>
  );
}

// 그림이 여럿이면 넓은 화면에서 두 개씩 나란히 둔다. 누르면 원본이 열린다.
function FigureGrid({ figures }: { figures: Figure[] }) {
  if (figures.length === 1) return <FigureImage figure={figures[0]} />;
  return (
    <div className="mt-5 grid gap-x-4 sm:grid-cols-2">
      {figures.map((figure) => (
        <FigureImage key={figure.src} figure={figure} />
      ))}
    </div>
  );
}

function FigureImage({ figure }: { figure: Figure }) {
  return (
    <figure className="mt-5">
      <a
        href={figure.src}
        target="_blank"
        rel="noreferrer noopener"
        className="block overflow-hidden rounded-xl border border-line bg-white"
      >
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto w-full"
        />
      </a>
      {figure.caption && (
        <figcaption className="mt-2 text-[13px] leading-relaxed text-faint">
          {figure.caption}
        </figcaption>
      )}
    </figure>
  );
}

function CapacityBlock({ capacity }: { capacity: Capacity }) {
  return (
    <>
      <dl className="grid gap-3 sm:grid-cols-2">
        {capacity.items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-line bg-card px-4 py-3.5"
          >
            <dt className="text-[12px] font-medium text-faint">{item.label}</dt>
            <dd className="mt-1 text-lg font-bold text-fg">{item.value}</dd>
            {item.note && (
              <dd className="mt-0.5 text-[13px] leading-relaxed">
                {item.note}
              </dd>
            )}
          </div>
        ))}
      </dl>
      {capacity.footnote && (
        <p className="mt-3 text-[12px] text-faint">{capacity.footnote}</p>
      )}
      {capacity.link && (
        <a
          href={capacity.link.href}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-3 inline-block text-[14px] font-medium text-fg/85 hover:text-fg"
        >
          {capacity.link.label} ↗
        </a>
      )}
      {capacity.figures && <FigureGrid figures={capacity.figures} />}
    </>
  );
}

function DataTableView({ table }: { table: DataTable }) {
  return (
    <div className="mt-5">
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-[13.5px] whitespace-nowrap">
          <thead className="bg-surface text-faint">
            <tr>
              {table.columns.map((column) => (
                <th key={column} className="px-3 py-2 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")} className="border-t border-line">
                {row.map((cell, index) => (
                  <td
                    key={`${index}-${cell}`}
                    className={`px-3 py-2 tabular-nums ${index === 0 ? "text-fg/90" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="mt-2 text-[12.5px] leading-relaxed text-faint">
          {table.note}
        </p>
      )}
    </div>
  );
}
