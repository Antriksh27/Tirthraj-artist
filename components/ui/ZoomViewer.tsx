"use client";

import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import Image from "next/image";

export function ZoomViewer({ src, alt }: { src: string; alt: string }) {
  // NOTE: For production with much larger source files, this should be revisited 
  // with a proper deep-zoom/tiled approach (e.g. OpenSeadragon) so the browser 
  // isn't loading one enormous file at full resolution up front.
  
  return (
    <div 
      className="w-full h-full bg-[#1A1815] flex items-center justify-center overflow-hidden"
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
    >
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={5} // Allows deep zoom on high-res images
        centerOnInit
        wheel={{ step: 0.1 }}
      >
        <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
          <div className="relative w-full h-[60vh] md:h-[85vh]">
            <Image 
              src={src} 
              alt={alt} 
              fill
              className="object-contain cursor-grab active:cursor-grabbing"
              priority
              sizes="100vw"
            />
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
