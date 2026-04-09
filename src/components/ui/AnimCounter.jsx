import { useState, useEffect } from "react";
import useInView from "@/hooks/useInView";

export default function AnimCounter({ end, suffix = "", prefix = "", duration = 2000 }) {
  const [ref, vis] = useInView();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!vis) return;
    const num = parseFloat(String(end).replace(/[^0-9.]/g, "")) || 0;
    const startTime = performance.now();
    function tick(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(ease * num * 10) / 10);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [vis, end]);
  return <span ref={ref}>{prefix}{val % 1 === 0 ? val : val.toFixed(1)}{suffix}</span>;
}
