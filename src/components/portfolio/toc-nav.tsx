"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

// 상세 페이지 목차. 지금 읽고 있는 구역을 표시한다.
export function TocNav({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    // 화면 위쪽 1/3 선을 지난 마지막 구역을 현재 구역으로 본다
    const update = () => {
      const line = window.innerHeight / 3;
      let current = sections[0]?.id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="목차" className="sticky top-16">
      <p className="mb-3 text-[11px] font-bold tracking-widest text-faint uppercase">
        목차
      </p>
      <ol className="space-y-2 border-l border-line">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={`-ml-px block border-l pl-3 text-[13px] leading-snug transition-colors hover:text-fg ${
                active === item.id
                  ? "border-fg font-medium text-fg"
                  : "border-transparent text-faint hover:border-faint"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
