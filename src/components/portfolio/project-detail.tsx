import Image from "next/image";
import type { ReactNode } from "react";
import type {
  Area,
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

  return (
    <article className="text-dim">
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

      <DetailSection title="개요">
        <p className="text-[15px] leading-[1.85]">{detail.overview}</p>
        {detail.figure && <FigureImage figure={detail.figure} />}
      </DetailSection>

      {detail.tasks && detail.tasks.length > 0 && (
        <DetailSection title="맡은 일">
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
        <DetailSection title={detail.capacity.title ?? "설계 기준과 예상 부하"}>
          <CapacityBlock capacity={detail.capacity} />
        </DetailSection>
      )}

      {detail.flow && (
        <DetailSection title={detail.flow.title}>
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
        <DetailSection key={area.title} title={area.title}>
          {area.design && (
            <p className="text-[15px] leading-[1.85]">{area.design}</p>
          )}
          {area.decisions && area.decisions.length > 0 && (
            <ul className="mt-4 space-y-4">
              {area.decisions.map((decision) => (
                <li key={decision.choice} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fg/50"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-fg">
                      {decision.choice}
                    </p>
                    <p className="mt-1 text-[14.5px] leading-[1.75]">
                      {decision.reason}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {area.figures?.map((figure) => (
            <FigureImage key={figure.src} figure={figure} />
          ))}
          {area.capacity && (
            <div className="mt-5">
              <CapacityBlock capacity={area.capacity} />
            </div>
          )}
          {area.troubleshooting && area.troubleshooting.length > 0 && (
            <ol className="mt-5 space-y-5">
              {area.troubleshooting.map((item, index) => (
                <TroubleshootingCard
                  key={item.title}
                  item={item}
                  index={
                    troubleshootingOffset(detail.areas!, areaIndex) + index
                  }
                />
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
        </DetailSection>
      ))}

      {detail.designPoints && detail.designPoints.length > 0 && (
        <DetailSection title="설계 포인트">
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
        <DetailSection title="문제 해결">
          <ol className="space-y-5">
            {detail.troubleshooting.map((item, index) => (
              <TroubleshootingCard key={item.title} item={item} index={index} />
            ))}
          </ol>
        </DetailSection>
      )}
    </article>
  );
}

// 서비스 링크가 있으면 GitHub보다 먼저 보여준다.
function projectLinks({ href, links = [] }: Project) {
  const [first, ...rest] = links;
  const github = href ? [{ label: "GitHub", href }] : [];
  return first ? [first, ...github, ...rest] : github;
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xs font-bold tracking-widest text-fg uppercase">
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

function TroubleshootingCard({
  item,
  index,
}: {
  item: Troubleshooting;
  index: number;
}) {
  return (
    <li className="rounded-xl border border-line bg-card p-5 sm:p-6">
      <p className="flex gap-3 text-[16px] leading-snug font-semibold text-fg">
        <span className="text-faint tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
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
      {item.figure && <FigureImage figure={item.figure} />}
    </li>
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
      {capacity.figures?.map((figure) => (
        <FigureImage key={figure.src} figure={figure} />
      ))}
    </>
  );
}

// 영역마다 나뉜 문제 해결 카드도 페이지 전체에서 이어지는 번호를 쓴다.
function troubleshootingOffset(areas: Area[], areaIndex: number) {
  return areas
    .slice(0, areaIndex)
    .reduce((sum, area) => sum + (area.troubleshooting?.length ?? 0), 0);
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
