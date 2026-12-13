import Card from "./Card";

export default function Skills({ skillGroups }) {
  return (
    <section id="skills" className="relative z-10 py-20">
      <div className="mx-auto w-[min(1080px,100%-2rem)]">
        <h2 className="mb-6 font-display text-3xl font-extrabold">Skills</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <Card key={group.id} title={group.title}>
              <ul className="space-y-3 p-5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-3">
                    <i
                      className={`${item.icon} w-5 text-center`}
                      aria-hidden="true"
                    ></i>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
