import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
export default function BeforeAfterComparison({ before, after }) {
  const [position, setPosition] = useState(50);
  const stageRef = useRef(null);
  const update = (event) => {
    const bounds = stageRef.current.getBoundingClientRect();
    if (bounds.width)
      setPosition(
        Math.max(
          0,
          Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100),
        ),
      );
  };
  return (
    <div className="edit-comparison" data-no-swipe>
      <div
        ref={stageRef}
        className="edit-comparison-stage"
        onPointerDown={(event) => {
          if (event.target.closest("input")) return;
          stageRef.current.setPointerCapture?.(event.pointerId);
          update(event);
        }}
        onPointerMove={(event) => {
          if (stageRef.current.hasPointerCapture?.(event.pointerId))
            update(event);
        }}
        onPointerUp={(event) =>
          stageRef.current.releasePointerCapture?.(event.pointerId)
        }
      >
        <img src={after} alt="After editing" draggable={false} />
        <div
          className="edit-comparison-before"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img src={before} alt="Before editing" draggable={false} />
        </div>
        <span
          className="edit-comparison-marker"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <MoveHorizontal size={18} />
        </span>
        <span className="edit-comparison-label is-before">Before</span>
        <span className="edit-comparison-label is-after">After</span>
      </div>
      <label className="edit-comparison-control">
        <span>Compare before & after</span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare before and after"
        />
        <output>{Math.round(position)}%</output>
      </label>
    </div>
  );
}
