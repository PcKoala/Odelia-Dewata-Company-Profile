import Link from "next/link";
import { en } from "@/lib/dictionaries/en";

// not-found does not receive params, so it uses English with a link home.
export default function NotFound() {
  return (
    <section className="sweep flex min-h-[80vh] items-center text-white">
      <div className="wrap pt-28">
        <h1 className="display max-w-[12ch] text-[44px] lg:text-[80px]">{en.notFound.title}</h1>
        <p className="mt-6 max-w-[40ch] text-faint">{en.notFound.text}</p>
        <Link href="/" className="btn btn-light mt-10">
          {en.notFound.back}
        </Link>
      </div>
    </section>
  );
}
