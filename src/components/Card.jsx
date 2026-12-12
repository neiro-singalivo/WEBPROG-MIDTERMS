function Card({ title, children, centered = false }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface/80 text-[13px] text-text backdrop-blur-md">
      {title && (
        <div
          className={`bg-accent px-4 py-2 text-base font-bold text-on-accent ${
            centered ? "text-center" : ""
          }`}
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
