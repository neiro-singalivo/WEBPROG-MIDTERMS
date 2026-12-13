import Card from "./Card";
import Profilephoto from "../assets/Profilephoto.png";

export default function Hero({ theme }) {
  const facts = [
    { id: 1, label: "Studying at", value: "Asia Pacific College" },
    { id: 2, label: "Lives in", value: "Taguig City" },
    { id: 3, label: "Learning", value: "BSIT" },
    { id: 4, label: "Status", value: "2nd year College student" },
  ];

  return (
    <section id="home" className="py-20">
      <div className="mx-auto grid w-[min(1080px,100%-2rem)] items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-2 text-lg font-semibold text-[#f5425a]">
            BSIT Student
          </p>
          <p className="mb-3 max-w-[40ch] text-xl text-[#2b50e6]">
            Curious about how tech works behind the scenes, learning one project
            at a time.
          </p>

          <img
            src={Profilephoto}
            alt="Profile pic"
            className="mb-5 h-32 w-32 rounded-full border-4 object-cover object-top shadow-lg sm:h-50 sm:w-50 mt-10"
          />
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            About Me
          </h1>
          <div className="my-5 max-w-[46ch]">
            <Card>
              <p className="p-5 text-lg text-muted">
                I’m Neiro Jacob C. Singalivo, a BSIT student at Asia Pacific
                College focused on building a career in IT. I’m driven by
                curiosity about how technology works behind the scenes, hands-on
                problem-solving, and steady skill growth.
              </p>
            </Card>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full border bg-nav px-6 py-3 font-medium text-white hover:brightness-110"
            >
              View my projects
            </a>
            <a
              href="#contact"
              className={`rounded-full border border-line px-6 py-3 font-medium text-white hover:brightness-110 ${
                theme === "dark" ? "bg-nav" : "bg-[#2b50e6]"
              }`}
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 font-mono text-sm">
          {facts.map((f) => (
            <p key={f.id} className="mb-1 text-muted">
              {f.label}:{" "}
              <strong className="font-medium text-text">{f.value}</strong>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
