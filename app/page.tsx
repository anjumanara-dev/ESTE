import Link from "next/link";

export default function Home() {
  return (
    <>
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-zinc-500">
          Winter Collection 2026
        </p>

        <h1 className="mt-5 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          Layer smart.
          <span className="block text-zinc-400">Look effortlessly aesthetic.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
          Premium 180 GSM tees and limited graphic sweatshirts, made for
          clean fits with a dark edge.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#"
            className="bg-zinc-950 px-7 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
          >
            Shop the drop
          </Link>
          <Link
            href="/shop"
            className="border border-zinc-950 px-7 py-3 text-sm font-bold uppercase tracking-widest hover:bg-zinc-950 hover:text-white"
          >
            Collections
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          <span>180 GSM premium fabric</span>
          <span>Limited editions</span>
          <span>Order via inbox</span>
        </div>
      </div>

      <div className="flex min-h-[420px] flex-col items-center justify-center bg-zinc-950 px-8 py-16 text-center text-white lg:min-h-[560px]">
        <p className="text-8xl font-black tracking-tighter sm:text-9xl">EE</p>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.35em]">
          Fallen Edition
        </p>
        <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">
          Even angels have a dark side. Product photo goes here.
        </p>
      </div>
 </section>

<section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
  <div className="flex items-end justify-between gap-4">
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-zinc-500">
        Featured
      </p>
      <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
        New drops
      </h2>
    </div>
    <Link
      href="/shop"
      className="hidden text-sm font-bold uppercase tracking-widest underline underline-offset-4 hover:text-zinc-500 sm:block"
    >
      View all
    </Link>
  </div>

  <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <article className="group border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex aspect-[4/5] items-center justify-center bg-zinc-100">
        <span className="text-5xl font-black tracking-tighter text-zinc-300 transition group-hover:scale-110">
          EE
        </span>
      </div>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          180 GSM · 7 colors
        </p>
        <h3 className="mt-2 font-bold uppercase">Premium Tee</h3>
        <p className="mt-1 text-sm text-zinc-500">Price TBA</p>
        <Link
          href="#"
          className="mt-4 block bg-zinc-950 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
        >
          View product
        </Link>
      </div>
    </article>

    <article className="group border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex aspect-[4/5] items-center justify-center bg-zinc-950">
        <span className="text-5xl font-black tracking-tighter text-white transition group-hover:scale-110">
          EE
        </span>
      </div>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Limited edition
        </p>
        <h3 className="mt-2 font-bold uppercase">Fallen Sweatshirt</h3>
        <p className="mt-1 text-sm text-zinc-500">Price TBA</p>
        <Link
          href="#"
          className="mt-4 block bg-zinc-950 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
        >
          View product
        </Link>
      </div>
    </article>

    <article className="group border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex aspect-[4/5] items-center justify-center bg-zinc-800">
        <span className="text-5xl font-black tracking-tighter text-white transition group-hover:scale-110">
          MJ
        </span>
      </div>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Graphic edition
        </p>
        <h3 className="mt-2 font-bold uppercase">Michael Jackson Sweatshirt</h3>
        <p className="mt-1 text-sm text-zinc-500">Price TBA</p>
        <Link
          href="#"
          className="mt-4 block bg-zinc-950 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
        >
          View product
        </Link>
      </div>
    </article>

    <article className="group border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex aspect-[4/5] items-center justify-center bg-zinc-200">
        <span className="text-4xl font-black tracking-tighter text-zinc-950 transition group-hover:scale-110">
          STFU*
        </span>
      </div>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Graphic edition
        </p>
        <h3 className="mt-2 font-bold uppercase">STFU Edition Sweatshirt</h3>
        <p className="mt-1 text-sm text-zinc-500">Price TBA</p>
        <Link
          href="#"
          className="mt-4 block bg-zinc-950 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
        >
          View product
        </Link>
      </div>
    </article>
  </div>
</section>
</>
);
}
