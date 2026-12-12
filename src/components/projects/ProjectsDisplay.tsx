"use client";

import { useState } from "react";
import ProjectsComponent from "./ProjectsComponent";
import { PROJECTS_LIST } from "./data/constant";

type SortOrder = "newest" | "largest" | "softest";

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "largest", label: "Largest first" },
  { value: "softest", label: "Most software-centric" },
];

const controlClass =
  "px-4 py-2 rounded-full bg-wz-abs-color text-wz-text-color font-wf-theme border-2 border-wz-secondary-color focus:border-wz-main-color focus:outline-none transition-colors duration-300";

const ProjectsDisplay = () => {

  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [query, setQuery] = useState("");

  const sorted = [...PROJECTS_LIST].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.time).getTime() - new Date(a.time).getTime();
    } else if (sortOrder === "largest") {
      return b.amount - a.amount;
    }
    return b.softness - a.softness;
  });

  const keyword = query.trim().toLowerCase();
  const visible = keyword
    ? sorted.filter(({ title, description, skills }) =>
        title.toLowerCase().includes(keyword) ||
        description.toLowerCase().includes(keyword) ||
        skills.some((skill) => skill.toLowerCase().includes(keyword))
      )
    : sorted;

  return (
    <div className="w-full">
      {/* Toolbar: search on the left, sort on the right */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by keyword, skill, or description"
          aria-label="Search projects"
          className={`${controlClass} flex-1 min-w-0`}
        />

        <label className="flex items-center gap-2 shrink-0 font-wf-title text-wz-text-color font-bold">
          <span className="whitespace-nowrap">Sorted by:</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as SortOrder)}
            className={`${controlClass} cursor-pointer`}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="font-wf-theme text-wz-text-color text-base opacity-70 mb-8">
        {keyword
          ? `${visible.length} of ${PROJECTS_LIST.length} projects`
          : `${PROJECTS_LIST.length} projects`}
      </p>

      {visible.length === 0 ? (
        <p className="font-wf-theme text-wz-text-color text-lg">
          No projects match &ldquo;{query.trim()}&rdquo;.
        </p>
      ) : (
        <div className="flex flex-row flex-wrap gap-8">
          {visible.map((project) => (
            <ProjectsComponent
              key={project.title}
              imagePath={project.imagePath}
              title={project.title}
              description={project.description}
              gitHub={project.gitHub}
              linkPath={project.linkPath}
              skills={project.skills}
              time={project.time}
              amount={project.amount}
              softness={project.softness}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsDisplay;
