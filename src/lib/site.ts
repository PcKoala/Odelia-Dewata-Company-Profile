// Company details used across the site. Replace the placeholders before launch.
export const site = {
  legalName: "CV. Odelia Dewata",
  name: "Odelia Dewata",
  // International format without "+" or spaces, e.g. "6281234567890"
  whatsapp: "628113892443",
  phoneDisplay: "+62 8113892443",
  email: "arunawidjana45@gmail.com",
  address: "Jl. Pulau Morotai No 54, Denpasar, Bali",
  url: "https://odeliadewata.com",
  copyrightYear: 2026,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function photo(id: string, width = 1600) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}
