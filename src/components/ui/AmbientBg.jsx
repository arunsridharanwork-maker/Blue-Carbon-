import { useState } from "react";

/**
 * Ambient video background component.
 * Renders a very low-opacity video behind content for visual richness.
 * Degrades gracefully if the video fails to load.
 */
export default function AmbientVideo({ src, poster, opacity = 0.08, overlay = "rgba(2,13,31,0.85)", children, className = "", style = {} }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      {/* Video background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <video
          autoPlay loop muted playsInline
          onCanPlay={() => setLoaded(true)}
          poster={poster}
          style={{
            position: "absolute", top: "50%", left: "50%",
            minWidth: "100%", minHeight: "100%",
            width: "auto", height: "auto",
            transform: "translate(-50%,-50%)",
            opacity: loaded ? opacity : 0,
            transition: "opacity 2s ease",
            objectFit: "cover",
          }}
        >
          <source src={src} type="video/mp4" />
        </video>
        {/* Dark overlay to keep text readable */}
        <div style={{ position: "absolute", inset: 0, background: overlay, zIndex: 1 }} />
      </div>
      {/* Content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}

/**
 * Ambient image background component.
 * Renders a very low-opacity static image behind content.
 */
export function AmbientImage({ src, opacity = 0.1, overlay = "rgba(2,13,31,0.88)", children, className = "", style = {} }) {
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `url(${src})`,
        backgroundSize: "cover", backgroundPosition: "center",
        opacity, filter: "saturate(0.6)",
      }} />
      <div style={{ position: "absolute", inset: 0, background: overlay, zIndex: 1 }} />
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
    </div>
  );
}
