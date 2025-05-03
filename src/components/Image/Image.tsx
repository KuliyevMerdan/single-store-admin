import { useEffect, useState } from "react";
// import styles from "./Image.module.scss";

type Props = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
}

const Image: React.FC<Props> = ({
  src,
  alt,
  className = "",
  fill = false,
}) => {
  const placeholder = "/default_tm.png";
  const [imageSrc, setImageSrc] = useState(src);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const img = new window.Image();
    img.src = src;

    img.onload = () => {
      setImageSrc(src);
      setLoading(false);
    };
    console.log("Image loaded:", loading);
    img.onerror = () => {
      setImageSrc(placeholder);
      setLoading(false);
    };
  }, [src]);

  return (
    <div className={`absolute inset-0 flex items-center justify-center bg-transparent rounded-md ${fill && "overflow-hidden"}`}>
      <img
        src={imageSrc}
        alt={alt}
        className={`max-w-full  ${fill ? 'h-auto' : 'max-h-full'} object-contain ${className}`}
        loading="lazy"
      />
    </div>
  );
}

export default Image;
