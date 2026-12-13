import { GraduationCap } from "lucide-react";
import DepthCarousel from "../reactbits/DepthCarousel";
import { useGalleryCapabilities } from "../../hooks/useGalleryCapabilities";
import ContentPager from "./ContentPager";
import ExpandableCopy from "./ExpandableCopy";
export function EducationPreview({ item }) {
  return (
    <article className="education-depth-card">
      <div className="education-depth-top">
        <span className="eyebrow">
          {item.startYear} —{" "}
          {item.isCurrent ? "Present" : item.endYear || "Completed"}
        </span>
        <GraduationCap size={30} strokeWidth={1.3} />
      </div>
      <h3>{item.degree}</h3>
      {item.field && <p className="education-depth-field">{item.field}</p>}
      <div className="education-depth-institution">
        {item.logo?.url && <img src={item.logo.url} alt="" loading="lazy" />}
        <p>{item.institution}</p>
      </div>
      {item.grade && <p className="education-depth-grade">{item.grade}</p>}
      <ExpandableCopy
        text={item.description}
        limit={160}
        label="Read education details"
      />
      {item.isCurrent && (
        <span className="education-depth-current">Currently studying ↗</span>
      )}
    </article>
  );
}
export default function EducationShowcase({ items }) {
  const { compact, reduced } = useGalleryCapabilities();
  if (!items.length) return null;
  if (compact || reduced || items.length === 1)
    return (
      <div className="showcase-bleed">
        <ContentPager
          items={items}
          label="education records"
          renderItem={(item) => <EducationPreview item={item} />}
        />
      </div>
    );
  return (
    <div className="education-depth-showcase showcase-bleed">
      <div className="showcase-toolbar">
        <p>Learning, one chapter at a time.</p>
        <span>Drag or use ← → to explore</span>
      </div>
      <div className="education-depth-stage">
        <DepthCarousel
          key={items.map((item) => item._id).join("|")}
          items={items}
          cardWidth={500}
          cardHeight={390}
          depth={180}
          spread={115}
          tilt={12}
          visibleCards={3}
          falloff={0.12}
          blur={0}
          autoplay={false}
          duration={400}
          renderItem={(item) => <EducationPreview item={item} />}
          ariaLabel="Education depth carousel"
        />
      </div>
    </div>
  );
}
