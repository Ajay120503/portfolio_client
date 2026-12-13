import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import AccordionGallery from "../reactbits/AccordionGallery";
import { useGalleryCapabilities } from "../../hooks/useGalleryCapabilities";
import { serviceVisual } from "../../lib/showcaseVisuals";
import ContentPager from "./ContentPager";
import ExpandableCopy from "./ExpandableCopy";
export function ServicePreview({ service, index = 0, showImage = true }) {
  const features = service.features || [];
  return (
    <article className="service-showcase-card">
      {showImage && (
        <img
          className="service-showcase-image"
          src={serviceVisual(service.title, index)}
          alt=""
        />
      )}
      <div className="service-showcase-body">
        <div>
          <span className="eyebrow">
            Service / {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{service.title}</h3>
          <ExpandableCopy text={service.description} limit={210} />
        </div>
        <div className="service-showcase-offer">
          {!!features.length && (
            <>
              <h4>What’s included</h4>
              <ul>
                {features.slice(0, 4).map((feature, i) => (
                  <li key={i}>
                    <Check size={15} />
                    {feature}
                  </li>
                ))}
              </ul>
              {features.length > 4 && (
                <details className="service-all-features">
                  <summary>All {features.length} features</summary>
                  <ul>
                    {features.slice(4).map((feature, i) => (
                      <li key={i}>
                        <Check size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </>
          )}
          <div className="service-showcase-footer">
            <p>{service.price || "Let’s discuss your project"}</p>
            <Link
              className="btn btn-primary btn-sm"
              to="/contact"
              aria-label={`Discuss ${service.title}`}
            >
              Get in touch
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
export default function ServiceShowcase({ services }) {
  const { compact, reduced } = useGalleryCapabilities();
  const [group, setGroup] = useState(0);
  const [active, setActive] = useState(0);
  if (!services.length) return null;
  if (compact || reduced || services.length === 1)
    return (
      <div className="showcase-bleed">
        <ContentPager
          items={services}
          label="services"
          renderItem={(service, index) => (
            <ServicePreview service={service} index={index} />
          )}
        />
      </div>
    );
  const safeGroup = Math.min(group, Math.ceil(services.length / 4) - 1);
  const offset = safeGroup * 4;
  const batch = services.slice(offset, offset + 4);
  const current = batch[active] || batch[0];
  const position = batch.indexOf(current);
  const previews = batch.map((service, index) => ({
    image: serviceVisual(service.title, offset + index),
    label: service.title,
  }));
  return (
    <div className="service-showcase showcase-bleed">
      <AccordionGallery
        key={batch.map((item) => item._id).join("|")}
        items={previews}
        height={285}
        gap={12}
        radius={10}
        expandRatio={0.62}
        tilt={0}
        parallax={0.2}
        trigger="click"
        accentColor="#e4ff43"
        textColor="#e7efb0"
        overlayColor="#000"
        grayscale={false}
        activeIndex={position}
        onActiveChange={setActive}
      />
      <div className="service-showcase-selector" aria-label="Choose a service">
        {batch.map((service, index) => (
          <button
            key={service._id}
            aria-pressed={position === index}
            onClick={() => setActive(index)}
          >
            {String(offset + index + 1).padStart(2, "0")}
            <span>{service.title}</span>
          </button>
        ))}
      </div>
      <ServicePreview
        key={current._id}
        service={current}
        index={offset + position}
        showImage={false}
      />
      {services.length > 4 && (
        <div className="content-pager-controls">
          <button
            className="btn btn-sm btn-outline"
            aria-label="Previous services group"
            disabled={safeGroup === 0}
            onClick={() => {
              setGroup(safeGroup - 1);
              setActive(0);
            }}
          >
            <ArrowLeft size={15} />
            Previous services
          </button>
          <p>
            {offset + 1}–{offset + batch.length} / {services.length}
          </p>
          <button
            className="btn btn-sm btn-outline"
            aria-label="Next services group"
            disabled={offset + 4 >= services.length}
            onClick={() => {
              setGroup(safeGroup + 1);
              setActive(0);
            }}
          >
            More services
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
