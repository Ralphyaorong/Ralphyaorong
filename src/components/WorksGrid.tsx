"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { workCategories, type Work } from "@/data/works";
import { WorkCard } from "@/components/WorkCard";

export function WorksGrid({ works }: { works: Work[] }) {
  const [current, setCurrent] = useState<(typeof workCategories)[number]>("全部");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = workCategories.indexOf(current);
  const visible = current === "全部" ? works : works.filter((work) => work.category === current);
  const withCovers = visible.filter((work) => work.cover);
  const withoutCovers = visible.filter((work) => !work.cover);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = workCategories.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setCurrent(workCategories[next]);
    tabs.current[next]?.focus();
  }

  return <>
    <div className="filters" role="tablist" aria-label="作品分类">
      {workCategories.map((category, index) => {
        const count = category === "全部" ? works.length : works.filter((work) => work.category === category).length;
        return (
          <button
            key={category}
            ref={(button) => { tabs.current[index] = button; }}
            id={`works-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={current === category}
            aria-controls="works-results"
            tabIndex={current === category ? 0 : -1}
            className={current === category ? "active" : ""}
            onClick={() => setCurrent(category)}
            onKeyDown={(event) => moveFocus(event, index)}
          >
            {category} <span aria-hidden="true">{count}</span>
          </button>
        );
      })}
    </div>
    <div role="tabpanel" id="works-results" aria-labelledby={`works-tab-${selectedIndex}`}>
      {withCovers.length > 0 && <div className="works-grid works-grid--editorial">
        {withCovers.map((work, index) => <WorkCard key={work.id} work={work} index={index} priority={index < 3} className={index === 0 ? "work-card--lead" : ""} />)}
      </div>}
      {withoutCovers.length > 0 && <div className="work-index">
        {withoutCovers.map((work) => (
          <article key={work.id}>
            <Link href={`/works/${work.slug}/`}>
              <span className="work-index__category">{work.category}</span>
              <div><h3>{work.title}</h3><p>{work.summary}</p></div>
              <span className="work-index__roles">{work.responsibilities.join(" · ")}</span>
              <span className="work-index__arrow" aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>}
    </div>
  </>;
}
