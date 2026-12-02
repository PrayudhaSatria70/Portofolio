type BrandMarkProps = {
  className?: string;
  title?: string;
};

export function BrandMark({
  className = "h-10 w-10",
  title = "Portfolio brand mark",
}: BrandMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo.png"
      alt={title}
      width={40}
      height={40}
      className={`rounded-md object-contain ${className}`}
      decoding="async"
    />
  );
}
