// Black band at the top of inner pages, so the header sits on dark like on the homepage.
export function PageIntro({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-black pt-36 pb-16 text-white lg:pt-48 lg:pb-24">
      <div className="wrap">
        {children}
        <h1 data-reveal className="display max-w-[16ch] text-[44px] lg:text-[88px]">
          {title}
        </h1>
        {intro && (
          <p data-reveal className="mt-6 max-w-[48ch] text-lg text-faint lg:mt-8">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
