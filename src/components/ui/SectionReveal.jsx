import { useReducedMotion } from "framer-motion";
import AnimatedContent from "../reactbits/AnimatedContent";
export default function SectionReveal({
  children,
  className = "",
  delay = 0,
  direction = "vertical",
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <AnimatedContent
      distance={24}
      direction={direction}
      duration={0.55}
      blur={0}
      delay={delay}
      threshold={0.08}
      className={className}
    >
      {children}
    </AnimatedContent>
  );
}
