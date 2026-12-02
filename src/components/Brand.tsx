import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Brand({ href, onClick }: { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-4 text-white">
      <Image src="/logo-mark.svg" alt="" width={34} height={44} priority className="h-11 w-auto" />
      <span className="text-xs font-semibold tracking-[0.14em] uppercase md:text-[15px]">{site.legalName}</span>
    </Link>
  );
}
