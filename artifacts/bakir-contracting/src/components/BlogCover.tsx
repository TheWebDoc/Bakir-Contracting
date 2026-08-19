import logo from "@assets/brand/bakir-logo.png";
import { resolveImg } from "@/lib/blog";

interface BlogCoverProps {
  hero: string | null;
  title: string;
}

export function BlogCover({ hero, title }: BlogCoverProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-foreground">
      {hero ? (
        <img
          src={resolveImg(hero)}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="h-full w-full bg-foreground bg-[radial-gradient(circle_at_80%_20%,hsl(var(--primary)/0.18),transparent_38%)]" />
      )}
      <div className="absolute left-3 top-3 rounded-sm bg-white/95 px-3 py-2 shadow-md backdrop-blur-sm">
        <img src={logo} alt="Bakir Contracting" className="w-28 sm:w-32" />
      </div>
    </div>
  );
}