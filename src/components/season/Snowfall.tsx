// Fixed values rather than Math.random(), so server and client markup match
const flakes = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  size: 4 + ((i * 7) % 6),
  duration: 9 + ((i * 5) % 8),
  delay: -((i * 11) % 17),
  opacity: 0.55 + ((i * 3) % 5) / 10,
}));

/** Fills the nearest positioned parent. Hidden outside Christmas mode. */
export function Snowfall() {
  return (
    <div aria-hidden="true" className="season-only absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snow-track"
          style={{
            left: `${flake.left}%`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        >
          <span className="block rounded-full bg-white" style={{ width: flake.size, height: flake.size }} />
        </span>
      ))}
    </div>
  );
}
