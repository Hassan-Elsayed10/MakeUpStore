const bulbs = ['#d8343c', '#edcb75', '#2f8a5b', '#fff3d6'];
const SPAN = 240;

/** A string of lights hanging from the header. Hidden outside Christmas mode. */
export function ChristmasLights() {
  return (
    <div aria-hidden="true" className="season-only relative z-20 h-0 pointer-events-none">
      <svg className="absolute top-0 inset-x-0 w-full h-10">
        <defs>
          <pattern id="christmas-lights" width={SPAN} height="40" patternUnits="userSpaceOnUse">
            <path d={`M0 0 Q${SPAN / 2} 32 ${SPAN} 0`} fill="none" stroke="#14452f" strokeWidth="1.5" />
            {bulbs.map((color, i) => {
              const t = (i + 0.5) / bulbs.length;
              const y = 64 * t * (1 - t);
              return (
                <g key={color} transform={`translate(${t * SPAN} ${y})`}>
                  <rect x="-2.5" y="-1" width="5" height="5" rx="1" fill="#14452f" />
                  <path
                    d="M0 3C5 6 5 12 0 18C-5 12 -5 6 0 3Z"
                    fill={color}
                    className="bulb"
                    style={{ animationDelay: `${i * -0.7}s` }}
                  />
                </g>
              );
            })}
          </pattern>
        </defs>
        <rect width="100%" height="40" fill="url(#christmas-lights)" />
      </svg>
    </div>
  );
}
