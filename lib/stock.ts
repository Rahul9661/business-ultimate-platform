// Unsplash stock photos. Every <Img> falls back to a gradient if a URL ever fails to load.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
export const STOCK = {
  hero: u("1497366216548-37526070297c", 1800), about: u("1522071820081-009f0129c71c", 1200), cta: u("1556761175-5973dc0f32e7", 1600),
  products: u("1553877522-43269d4ea984", 1600), contact: u("1521737604893-d14cc237f11d", 1600), form: u("1454165804606-c3d57bc86b40", 1600),
  team: u("1531482615713-2afd69097998", 1600), blog: u("1460925895917-afdab827c52f", 1600), track: u("1504384308090-c894fdcc538d", 1600),
  cards: ["1460925895917-afdab827c52f", "1542744173-8e7e53415bb0", "1552664730-d307ca884978", "1519389950473-47ba0277781c", "1504384308090-c894fdcc538d", "1553877522-43269d4ea984"].map((i) => u(i, 800)),
};
