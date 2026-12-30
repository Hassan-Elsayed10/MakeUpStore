import { cn } from '@/lib/utils';

const baubles = [
  [105, 88, '#d8343c'], [84, 128, '#edcb75'], [122, 138, '#fff3d6'],
  [68, 186, '#d8343c'], [106, 196, '#edcb75'], [146, 184, '#d8343c'],
  [50, 252, '#edcb75'], [88, 266, '#fff3d6'], [128, 262, '#d8343c'], [162, 250, '#edcb75'],
] as const;

/** Decorative scene for the hero. Hidden outside Christmas mode. */
export function SantaAndTree({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 340"
      aria-hidden="true"
      className={cn('season-only pointer-events-none rtl:-scale-x-100', className)}
    >
      <ellipse cx="160" cy="331" rx="156" ry="8" fill="#42101f" opacity="0.18" />

      {/* Tree */}
      <rect x="93" y="284" width="24" height="46" rx="3" fill="#6b3f26" />
      <path d="M105 146 L190 270 Q197 284 182 285 Q168 296 152 287 Q137 299 121 289 Q105 300 89 289 Q73 299 58 287 Q42 296 28 285 Q13 284 20 270Z" fill="#14452f" />
      <path d="M105 88 L169 196 Q175 208 162 210 Q149 219 135 211 Q120 221 105 212 Q90 221 75 211 Q61 219 48 210 Q35 208 41 196Z" fill="#1d5c3f" />
      <path d="M105 36 L147 128 Q152 139 141 141 Q129 149 117 142 Q105 150 93 142 Q81 149 69 141 Q58 139 63 128Z" fill="#287350" />
      <g fill="none" stroke="#edcb75" strokeWidth="3" strokeLinecap="round">
        <path d="M78 100 Q105 122 132 100" />
        <path d="M58 166 Q105 192 152 166" />
        <path d="M42 234 Q105 264 168 234" />
      </g>
      {baubles.map(([x, y, color], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill={color} className="bulb" style={{ animationDelay: `${i * -0.6}s` }} />
      ))}
      <path d="M105 12 L111.5 28 L129 29.5 L115.5 40.5 L120 57.5 L105 48 L90 57.5 L94.5 40.5 L81 29.5 L98.5 28Z" fill="#edcb75" />

      {/* Gifts */}
      <rect x="18" y="296" width="42" height="34" rx="3" fill="#a81e26" />
      <path d="M39 296V330M39 296C28 280 20 292 39 296C58 292 50 280 39 296" fill="none" stroke="#edcb75" strokeWidth="5" />
      <rect x="64" y="306" width="32" height="24" rx="3" fill="#fff3d6" />
      <path d="M80 306V330M64 317H96" stroke="#287350" strokeWidth="4" />

      {/* Santa */}
      <g>
        {/* Sack */}
        <path d="M272 214 C312 212 322 258 312 300 Q306 322 270 316Z" fill="#8a5a38" />
        {/* Legs and boots */}
        <path d="M218 280H243V318H218ZM249 280H274V318H249Z" fill="#a81e26" />
        <path d="M216 308H243V330H206Q204 318 216 316ZM249 308H276V316Q288 318 286 330H249Z" fill="#1e181b" />
        {/* Coat */}
        <path d="M222 204 Q246 194 270 204 Q292 244 286 290 Q246 302 206 290 Q200 244 222 204Z" fill="#c8242e" />
        <path d="M206 284 Q246 296 286 284 V296 Q246 308 206 296Z" fill="#fff" />
        <path d="M240 200H252V297H240Z" fill="#fff" />
        <path d="M204 254 Q246 266 288 254 V267 Q246 279 204 267Z" fill="#1e181b" />
        <rect x="237" y="257" width="18" height="17" rx="2.5" fill="none" stroke="#edcb75" strokeWidth="4" />
        {/* Resting arm */}
        <path d="M270 214 Q292 226 284 248" fill="none" stroke="#a81e26" strokeWidth="18" strokeLinecap="round" />
        <circle cx="282" cy="253" r="9" fill="#14452f" />
        {/* Waving arm */}
        <g className="santa-wave">
          <path d="M223 216 Q204 212 196 190" fill="none" stroke="#a81e26" strokeWidth="18" strokeLinecap="round" />
          <path d="M187 189 L204 182" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <circle cx="191" cy="173" r="10" fill="#14452f" />
        </g>
        {/* Head */}
        <circle cx="246" cy="168" r="28" fill="#f3c6a5" />
        <path d="M217 166 Q213 224 246 232 Q279 224 275 166 Q268 182 246 180 Q224 182 217 166Z" fill="#fff" />
        <path d="M240 191 Q246 198 252 191" fill="none" stroke="#a81e26" strokeWidth="3" strokeLinecap="round" />
        <path d="M246 181 Q234 176 226 187 Q238 192 246 185 Q254 192 266 187 Q258 176 246 181Z" fill="#f4eff1" />
        <circle cx="246" cy="175" r="5" fill="#dd8a72" />
        <circle cx="236" cy="164" r="2.8" fill="#1e181b" />
        <circle cx="256" cy="164" r="2.8" fill="#1e181b" />
        {/* Hat */}
        <path d="M218 152 Q222 112 254 112 Q284 114 288 150 Q278 140 270 142 L274 152Z" fill="#c8242e" />
        <rect x="212" y="145" width="68" height="14" rx="7" fill="#fff" />
        <circle cx="288" cy="154" r="8" fill="#fff" />
      </g>
    </svg>
  );
}
