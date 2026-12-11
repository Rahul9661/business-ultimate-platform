export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const isObjectId = (s: string) => /^[a-f0-9]{24}$/.test(s);
