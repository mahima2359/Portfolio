function AboutBio({ paragraphs }) {
  const highlightClass = {
    primary: "text-primary-400 font-semibold",
    accent: "text-accent-400 font-semibold",
  };

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={`text-lg leading-relaxed text-white/90${index < paragraphs.length - 1 ? " mb-6" : ""}`}
        >
          {paragraph.parts.map((part, partIndex) =>
            typeof part === "string" ? (
              <span key={partIndex}>{part}</span>
            ) : (
              <span key={partIndex} className={highlightClass[part.highlight]}>
                {part.text}
              </span>
            )
          )}
        </p>
      ))}
    </>
  );
}

export default AboutBio;
