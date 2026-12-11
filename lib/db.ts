import mongoose from "mongoose";
const g = global as any; g.m ||= { c: null, p: null };
export async function db() {
  if (g.m.c) return g.m.c;
  g.m.p ||= mongoose.connect(process.env.MONGODB_URI!);
  return (g.m.c = await g.m.p);
}
