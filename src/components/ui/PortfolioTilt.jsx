import { useReducedMotion } from "framer-motion";
import TiltedCard from "../reactbits/TiltedCard";
export default function PortfolioTilt({ src, alt, className = "", children }) {
  const reduced = useReducedMotion();
  return (
    <div className={`portfolio-tilt ${className}`}>
      <TiltedCard
        imageSrc={src}
        altText={alt}
        containerHeight="100%"
        containerWidth="100%"
        imageHeight="100%"
        imageWidth="100%"
        scaleOnHover={reduced ? 1 : 1.015}
        rotateAmplitude={reduced ? 0 : 5}
        parallax={reduced ? 0 : 0.35}
        glare={0}
        shadow={0}
        showTooltip={false}
        intro={false}
        gyroscope={false}
        radius={12}
      >
        {children}
      </TiltedCard>
    </div>
  );
}
