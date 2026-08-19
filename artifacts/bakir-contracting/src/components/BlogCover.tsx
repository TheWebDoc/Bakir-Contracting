import logo from "@assets/brand/bakir-logo.png";

interface BlogCoverProps {
  hero: string | null;
  title: string;
}

export function BlogCover(_props: BlogCoverProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,hsl(var(--primary)/0.22),transparent_42%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-sm bg-white/95 px-5 py-4 shadow-lg backdrop-blur-sm">
          <img src={logo} alt="Bakir Contracting" className="w-40 sm:w-48" />
        </div>
      </div>
    </div>
  );
}