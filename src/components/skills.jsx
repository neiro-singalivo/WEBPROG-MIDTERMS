export default function Skills({ skills }) {
  return (
    <section id="skills" className="relative z-10 py-20">
      <div className="mx-auto w-[min(1080px,100%-2rem)]">
        <h2 className="mb-6 font-display text-3xl font-extrabold">Skills</h2>
        <ul className="flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-line bg-surface px-4 py-1.5 text-[0.95rem]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
