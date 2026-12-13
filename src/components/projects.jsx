import { useMemo, useState } from "react";

export default function Projects({ projects, categories, theme }) {
  const [active, setActive] = useState("All");
  const linkColor = theme === "dark" ? "text-nav-accent" : "text-nav";

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((project) => project.category === active),
    [active, projects],
  );

  return (
    <section id="projects" className="relative z-10 py-20">
      <div className="mx-auto w-[min(1080px,100%-2rem)]">
        <h2 className="mb-6 font-display text-3xl font-extrabold">Projects</h2>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 ${
                category === active
                  ? "border-nav bg-nav text-white"
                  : "border-line"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="text-muted">No projects in this category yet.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <article
                key={project.id}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5"
              >
                <h3 className="font-display text-xl font-extrabold">
                  {project.title}
                </h3>
                <p className="flex-1 text-[0.96rem] text-muted">
                  {project.description}
                </p>
                {project.mentions && (
                  <p className="text-sm text-muted text-blue-500 font-bold">
                    {project.mentions}
                  </p>
                )}
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-line px-2 py-0.5 text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium hover:underline ${linkColor}`}
                    >
                      Live site
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium hover:underline ${linkColor}`}
                    >
                      GitHub repo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
