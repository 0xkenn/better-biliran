import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  sizes: string;
  loading?: "eager" | "lazy";
};

export function BrandLogo({ className = "", sizes, loading = "lazy" }: BrandLogoProps) {
  return (
    // Frame the artwork without the square asset's transparent padding.
    <div className={`relative aspect-[1.7] w-full ${className}`}>
      <Image
        src="/images/logos/better-biliran-light.png"
        alt="Better Biliran"
        fill
        className="object-cover object-[center_54%]"
        sizes={sizes}
        loading={loading}
      />
    </div>
  );
}
