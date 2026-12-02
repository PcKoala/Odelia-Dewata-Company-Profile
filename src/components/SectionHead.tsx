export function SectionHead({
  title,
  intro,
  tone = "light",
  as: Tag = "h2",
}: {
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <Tag data-reveal className="display text-[40px] lg:text-[64px]">
        {title}
      </Tag>
      {intro && (
        <p data-reveal className={`max-w-[36ch] ${tone === "dark" ? "text-faint" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
