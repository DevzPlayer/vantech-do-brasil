import Image from "next/image";
import type { FotoInfo } from "@/lib/imagens";

type Props = {
  foto?: FotoInfo;
  className?: string; // precisa conter o posicionamento e o tamanho (ex.: "relative h-44 w-full")
  sizes?: string;
  priority?: boolean;
  children?: React.ReactNode; // visual de reserva quando nao ha foto
};

export default function Foto({
  foto,
  className = "relative",
  sizes = "100vw",
  priority = false,
  children,
}: Props) {
  if (!foto) return <>{children}</>;

  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
        style={{ objectPosition: foto.position ?? "center" }}
      />
      {foto.ilustrativa && (
        <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-0.5 text-[11px] text-white/85">
          Imagem ilustrativa
        </span>
      )}
    </div>
  );
}