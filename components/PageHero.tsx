import Img from "./Img";
export default function PageHero({ title, sub, img }: { title: string; sub?: string; img?: string }) {
  return (<section className="relative isolate overflow-hidden px-6 py-24 text-center text-white">
    <Img src={img} eager className="absolute inset-0 -z-20 h-full w-full animate-[zoom_20s_ease-in-out_infinite_alternate] object-cover" />
    <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(135deg,rgba(0,0,0,.78),rgba(0,0,0,.4))" }} />
    <h1 className="animate-[fadeUp_.8s_ease_both] text-4xl font-extrabold md:text-5xl">{title}</h1>
    {sub && <p className="mx-auto mt-3 max-w-xl animate-[fadeUp_.8s_.15s_ease_both] text-white/80">{sub}</p>}
  </section>);
}
