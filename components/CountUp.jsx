"use client";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ end, duration = 1500, suffix = "" }) {
  const [val, setVal] = useState(0);
  const [run, setRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    let start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / duration, 1);
      setVal(Math.floor((1 - (1 - p) ** 3) * Number(end)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [run, end, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}