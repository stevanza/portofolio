"use client";

import { useState } from "react";

/**
 * Profile photo for the hero. Save the image as public/profile.jpg — until it
 * exists, a soft placeholder circle holds the space so the layout never shifts.
 */
export default function Avatar() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />
      <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white shadow-lg shadow-slate-900/10 bg-gradient-to-br from-slate-200 to-slate-300">
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/profile.jpg"
            alt="Stevanza Gian Maheswara"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
