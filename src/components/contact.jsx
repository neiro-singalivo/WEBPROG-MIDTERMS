export default function Contact({ socials }) {
  return (
    <section id="contact" className="relative z-10 py-20">
      <div className="mx-auto w-[min(1080px,100%-2rem)]">
        <h2 className="mb-4 font-display text-3xl font-extrabold">Contacts</h2>
        <p className="mb-4 max-w-[60ch] text-muted">
          Reach out and talk to me here
        </p>
        <ul className="flex flex-wrap gap-3">
          {socials.map(({ id, label, url, icon }) => (
            <li key={id}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-medium text-accent transition-colors hover:bg-text hover:text-bg"
              >
                <i className={icon}></i>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
