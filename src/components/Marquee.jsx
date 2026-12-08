import { useLayoutEffect, useRef, useState } from 'react';
import { TechBadge } from './TechIcon';

function MarqueeSet({ items, large, setRef, ariaHidden }) {
  const itemClass = large ? 'mi lg' : 'mi';

  return (
    <div className="ms" ref={setRef} aria-hidden={ariaHidden || undefined}>
      {items.map((item) => (
        <div className={itemClass} key={item.id}>
          <TechBadge id={item.id} large={large} />
          {item.label}
        </div>
      ))}
    </div>
  );
}

/**
 * Infinite horizontal marquee that measures container and set widths so
 * each half of the track is at least as wide as its container (no gaps).
 */
export function Marquee({
  items,
  ariaLabel,
  size = 'sm',
  speed = 'default',
}) {
  const containerRef = useRef(null);
  const firstSetRef = useRef(null);
  const [repeatCount, setRepeatCount] = useState(1);

  const large = size === 'lg';
  const trackClass = speed === 'slow' ? 'mt tk' : 'mt';

  useLayoutEffect(() => {
    const container = containerRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;

    const measure = () => {
      const containerWidth = container.clientWidth;
      const setWidth = firstSet.scrollWidth;
      if (containerWidth > 0 && setWidth > 0) {
        const needed = Math.max(1, Math.ceil(containerWidth / setWidth));
        setRepeatCount((prev) => (prev === needed ? prev : needed));
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(firstSet);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [items, size]);

  const copies = Array.from({ length: repeatCount }, (_, index) => index);

  return (
    <div className="mq" role="group" aria-label={ariaLabel} ref={containerRef}>
      <div className={trackClass}>
        {copies.map((copyIndex) => (
          <MarqueeSet
            key={`a-${copyIndex}`}
            items={items}
            large={large}
            setRef={copyIndex === 0 ? firstSetRef : undefined}
            ariaHidden={copyIndex > 0}
          />
        ))}
        {copies.map((copyIndex) => (
          <MarqueeSet
            key={`b-${copyIndex}`}
            items={items}
            large={large}
            ariaHidden
          />
        ))}
      </div>
    </div>
  );
}
