"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/projects";

export default function WorkGrid() {
  const [mode, setMode] = useState<"grid" | "index">("grid");
  return (
    <section className="work-browser">
      <div className="work-toolbar">
        <p>Selected work</p>
        <div className="view-switch" role="group" aria-label="Change work view">
          <button aria-pressed={mode === "grid"} className={mode === "grid" ? "active" : ""} onClick={() => setMode("grid")}>Grid</button>
          <button aria-pressed={mode === "index"} className={mode === "index" ? "active" : ""} onClick={() => setMode("index")}>Index</button>
        </div>
      </div>

      {mode === "grid" ? (
        <div className="project-grid">
          {projects.map((project, i) => (
            <Link href={`/work/${project.slug}`} className={`project-card card-${i + 1}`} key={project.slug}>
              <div className="project-media">
                <Image src={project.cover} alt={project.title} fill sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <div className="project-meta">
                <h2>{project.title}</h2>
                <p>{project.category} · {project.location}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="project-index">
          {projects.map((project, i) => (
            <Link href={`/work/${project.slug}`} key={project.slug}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{project.title}</strong>
              <em>{project.category}</em>
              <small>{project.location}</small>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
