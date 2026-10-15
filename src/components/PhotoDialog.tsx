import { useEffect, useRef } from 'react';
import type { MenuItem } from '../data/menu';
import { FoodImage } from './FoodImage';
import { BrandIcon } from './BrandIcon';
export function PhotoDialog({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!item || !ref.current) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current.showModal();
    return () => {
      ref.current?.close();
      document.body.style.overflow = previous;
    };
  }, [item]);
  return (
    <dialog
      ref={ref}
      className="photo-dialog"
      aria-labelledby="photo-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {item && (
        <>
          <button
            className="icon-button dialog-close"
            aria-label="Close food image"
            onClick={onClose}
          >
            <BrandIcon name="close" />
          </button>
          <FoodImage
            image={item.image}
            alt={`${item.name} — takeout imagery concept`}
            eager
            sizes="(max-width: 700px) 100vw, 750px"
          />
          <div className="photo-dialog-caption">
            <h2 id="photo-dialog-title">{item.name}</h2>
            <p>Illustrative takeout imagery. Final presentation may vary.</p>
          </div>
        </>
      )}
    </dialog>
  );
}
