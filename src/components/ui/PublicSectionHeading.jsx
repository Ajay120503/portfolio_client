import BlurText from "../reactbits/BlurText";

export default function PublicSectionHeading({
  kicker,
  title,
  accent,
  description,
  as: Heading = "h2",
  className = "",
}) {
  return (
    <div className={`section-heading ${className}`}>
      <div>
        {kicker && <p className="eyebrow mb-4">{kicker}</p>}
        <Heading
          className="section-heading-title"
          aria-label={[title, accent].filter(Boolean).join(" ")}
        >
          <BlurText
            text={title}
            delay={55}
            distance={15}
            blur={5}
            stepDuration={0.2}
          />
          {accent && (
            <BlurText
              text={accent}
              className="text-primary"
              delay={55}
              distance={15}
              blur={5}
              stepDuration={0.2}
            />
          )}
        </Heading>
      </div>
      {description && (
        <p className="section-heading-description">{description}</p>
      )}
    </div>
  );
}
