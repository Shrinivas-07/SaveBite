import React, { useId } from 'react';

/**
 * Unified industry-level SaveBite brand emblem.
 * Uses the exact same geometric 'S' + Leaf Shield monogram across web, PWA, and Android APK.
 */
export default function SaveBiteLogo({ className = 'w-9 h-9', showBadgeFrame = true }) {
  const uid = useId().replace(/:/g, '');

  const bgId = `sb-bg-${uid}`;
  const borderId = `sb-border-${uid}`;
  const glowId = `sb-glow-${uid}`;
  const shieldFillId = `sb-sfill-${uid}`;
  const shieldStrokeId = `sb-sstroke-${uid}`;
  const sGradId = `sb-sgrad-${uid}`;
  const leafGradId = `sb-leaf-${uid}`;
  const maskId = `sb-mask-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      className={className}
      aria-label="SaveBite Logo"
    >
      <defs>
        <radialGradient id={bgId} cx="32%" cy="22%" r="85%">
          <stop offset="0%" stopColor="#0B3B2E" />
          <stop offset="55%" stopColor="#041914" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
        <linearGradient id={borderId} x1="16" y1="16" x2="496" y2="496" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#10B981" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={shieldFillId} x1="128" y1="88" x2="384" y2="424" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B4F3E" />
          <stop offset="55%" stopColor="#05382B" />
          <stop offset="100%" stopColor="#021D16" />
        </linearGradient>
        <linearGradient id={shieldStrokeId} x1="128" y1="92" x2="384" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="45%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={sGradId} x1="172" y1="168" x2="340" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="42%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id={leafGradId} x1="294" y1="86" x2="382" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="50%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <mask id={maskId}>
          <rect x="0" y="0" width="512" height="512" fill="white" />
          <path
            d="M 288 149 C 292 103, 333 82, 384 86 C 380 104, 374 118, 365 129 C 356 124, 347 129, 347 138 C 347 144, 353 148, 359 148 C 344 157, 323 160, 294 155 Z"
            fill="black"
            stroke="black"
            strokeWidth="14"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {showBadgeFrame && (
        <>
          <rect
            x="14"
            y="14"
            width="484"
            height="484"
            rx="112"
            fill={`url(#${bgId})`}
            stroke={`url(#${borderId})`}
            strokeWidth="6"
          />
          <circle cx="256" cy="240" r="215" fill={`url(#${glowId})`} />
        </>
      )}

      <g transform="translate(256 258) scale(1.04) translate(-256 -256)">
        <g mask={`url(#${maskId})`}>
          <path
            d="M 256 102 C 286 102, 326 114, 366 132 C 380 138, 388 150, 388 166 L 388 250 C 388 330, 328 386, 266 412 C 259 415, 253 415, 246 412 C 184 386, 124 330, 124 250 L 124 166 C 124 150, 132 138, 146 132 C 186 114, 226 102, 256 102 Z"
            fill={`url(#${shieldFillId})`}
            stroke={`url(#${shieldStrokeId})`}
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M 256 122 C 283 122, 319 133, 354 148 C 364 152, 369 160, 369 172 L 369 248 C 369 316, 318 366, 263 390 C 258 392, 254 392, 249 390 C 194 366, 143 316, 143 248 L 143 172 C 143 160, 148 152, 158 148 C 193 133, 229 122, 256 122 Z"
            fill="none"
            stroke="#A7F3D0"
            strokeOpacity="0.18"
            strokeWidth="2.5"
          />
        </g>

        <path
          d="M 294 146 C 298 106, 336 86, 380 90 C 377 104, 372 118, 364 128 C 356 124, 348 128, 348 136 C 348 142, 353 146, 358 146 C 344 155, 324 158, 298 153 Z"
          fill={`url(#${leafGradId})`}
        />
        <path
          d="M 307 142 C 325 126, 342 114, 362 103"
          fill="none"
          stroke="#032C22"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.72"
        />

        <path
          d="M 322 174 L 234 174 C 194 174, 174 196, 174 226 C 174 256, 194 274, 232 278 L 276 282 C 290 284, 296 290, 296 301 C 296 312, 288 318, 272 318 L 198 318 L 180 356 L 276 356 C 318 356, 338 334, 338 302 C 338 270, 316 250, 276 246 L 234 242 C 220 240, 214 234, 214 224 C 214 214, 222 208, 238 208 L 304 208 Z"
          fill={`url(#${sGradId})`}
        />
      </g>
    </svg>
  );
}
