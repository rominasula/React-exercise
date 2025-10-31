export default function Light({ src, alt, onClick, className }) {
  return (
    <img
      src={src}
      alt={alt}
      onClick={onClick}
      className={className}
    />
  );
}
