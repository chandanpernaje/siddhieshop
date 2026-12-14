import React, { useState, useEffect } from 'react';
import { getFallbackProductImage } from '../utils/imageFallback';

export default function SmartImage({ src, fallbackSrc, alt = '', className = '', style, ...rest }) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc || getFallbackProductImage(src, alt));
  const [triedFallbackSrc, setTriedFallbackSrc] = useState(false);

  useEffect(() => {
    setImgSrc(src || fallbackSrc || getFallbackProductImage(src, alt));
    setTriedFallbackSrc(false);
  }, [src, fallbackSrc, alt]);

  const handleError = () => {
    if (!triedFallbackSrc && fallbackSrc && imgSrc !== fallbackSrc) {
      setTriedFallbackSrc(true);
      setImgSrc(fallbackSrc);
      return;
    }
    const generated = getFallbackProductImage(src || imgSrc, alt);
    if (imgSrc !== generated) {
      setImgSrc(generated);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className={className}
      style={style}
      {...rest}
    />
  );
}
