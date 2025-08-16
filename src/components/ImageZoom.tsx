import Image from "next/image";
import React, { useEffect, useState } from "react";

function ImageZoom({ width, height, src, alt, className }: any) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      {isZoomed ? (
        <div
          className="fixed top-0 left-0 w-full h-full bg-background z-50"
          onClick={() => {
            setIsZoomed(false);
            document.body.classList.toggle("overflow-hidden");
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={800}
            height={800}
            className={`${className} w-[300px] h-[300px] md:w-[600px] md:h-[600px] object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hover:cursor-zoom-out rounded`}
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`${className} border border-border hover:cursor-zoom-in`}
          onClick={() => {
            setIsZoomed(true);
            document.body.classList.toggle("overflow-hidden");
          }}
        />
      )}
    </>
  );
}

export default ImageZoom;
