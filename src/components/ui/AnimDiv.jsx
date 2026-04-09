import useInView from "@/hooks/useInView";

export default function AnimDiv({ className = "", children, delay = 0, ...props }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} className={`anim-in ${vis ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms`, ...(props.style || {}) }} {...props}>
      {children}
    </div>
  );
}
