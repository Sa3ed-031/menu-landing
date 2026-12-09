"use client";

import { useEffect, useRef, useState } from "react";

// عرض موبايل حقيقي: الموقع بينعرض فيه، وبعدين بيتصغّر ليعبّي الإطار مهما كان حجمه
const SCREEN_WIDTH = 390;

type LiveScreenProps = {
  src: string;
  title: string;
};

export function LiveScreen({ src, title }: LiveScreenProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = boxRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const scale = box.width / SCREEN_WIDTH;

  return (
    <div ref={boxRef} className="w-full h-full relative overflow-hidden">
      {box.width > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="absolute top-0 left-0 border-0 origin-top-left"
          style={{
            width: SCREEN_WIDTH,
            height: box.height / scale,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
