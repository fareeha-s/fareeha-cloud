import React, { useState } from 'react';
import type { EventItem } from '../data/events';

const cover: React.CSSProperties = { objectFit: 'cover', objectPosition: 'center' };

// A party's cover. Most are long animations, so a small still of the first frame
// fills the square straight away and the animation takes over once it arrives.
export const EventCover: React.FC<{ image: EventItem['image']; alt: string }> = ({ image, alt }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative w-full h-full">
      {image?.poster && !loaded && (
        <img src={image.poster} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full" style={cover} />
      )}
      <picture>
        {image?.avif && <source srcSet={image.avif} type="image/avif" />}
        <source srcSet={image?.webp || './images/partiful/ms-giphy.webp'} type="image/webp" />
        <img
          src={image?.fallback || './images/partiful/ms-fallback.jpg'}
          alt={alt}
          className="relative w-full h-full"
          // Hidden until ready, so a half-downloaded frame never covers the still
          style={{ ...cover, opacity: loaded || !image?.poster ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      </picture>
    </div>
  );
};
