import React, { useState } from 'react';

export default function UserAvatar({ src, name = 'User', className = 'w-8 h-8 rounded-lg', fallbackClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' }) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');

  if (!src || failed) {
    return (
      <div
        className={`${className} ${fallbackClass} border flex items-center justify-center font-extrabold text-[10px] select-none shrink-0`}
        aria-label={name}
      >
        {initials || 'SB'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`${className} object-cover shrink-0`}
    />
  );
}
