import Image from "next/image";

type ProjectFrameProps = {
  image?: { src: string; alt: string };
  slot: string;
};

export function ProjectFrame({ image, slot }: ProjectFrameProps) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden border border-line bg-obsidian">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden border border-line bg-obsidian">
      <svg
        viewBox="0 0 640 400"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#283440" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" />
          ))}
          {[80, 160, 240, 320].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>
        <rect x="120" y="80" width="400" height="240" stroke="#9BA5B1" strokeWidth="1.2" />
        <line x1="120" y1="200" x2="520" y2="200" stroke="#9BA5B1" strokeWidth="1.2" />
        <path d="M320 80V320" stroke="#9BA5B1" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="312" y="192" width="16" height="16" fill="#245BDB" />
        <path d="M120 64H520" stroke="#9BA5B1" strokeWidth="1" />
      </svg>
      <span className="eyebrow absolute bottom-4 left-5 text-slate">
        Project visual / Slot {slot}
      </span>
    </div>
  );
}
