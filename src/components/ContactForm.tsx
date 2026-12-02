"use client";

import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

const field =
  "h-13 w-full appearance-none rounded-none border-0 border-b border-black bg-transparent px-0.5 text-base text-black outline-none placeholder:text-muted focus:border-b-2";

export function ContactForm({ dict }: { dict: Dictionary["contact"]["form"] }) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      dict.greeting,
      "",
      `${dict.name}: ${data.get("name")}`,
      `${dict.phone}: ${data.get("phone") || "-"}`,
      `${dict.type}: ${data.get("type")}`,
      `${dict.location}: ${data.get("location") || "-"}`,
      "",
      String(data.get("message")),
    ];
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} data-reveal className="grid gap-5 bg-white px-5.5 py-7 text-black sm:p-11">
      <h3 className="display mb-1 text-2xl tracking-[-0.02em]">{dict.title}</h3>
      <label className="grid gap-2 text-sm font-medium">
        {dict.name}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          {dict.phone}
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          {dict.type}
          <select name="type" className={`${field} cursor-pointer`}>
            {dict.typeOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        {dict.location}
        <input name="location" placeholder={dict.locationPlaceholder} className={field} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        {dict.message}
        <textarea name="message" required rows={3} className={`${field} h-24 resize-none py-3`} />
      </label>
      <button type="submit" className="btn btn-dark mt-3 w-full">
        {dict.submit}
      </button>
      <p className="text-sm text-muted">{dict.note}</p>
    </form>
  );
}
