    "use client";

    import { useState } from "react";
    import Link from "next/link";

    const products = [
    {
        id: 1,
        name: "Premium Tee",
        category: "Tees",
        tag: "180 GSM · 7 colors",
        price: "Price TBA",
        initials: "EE",
        panelClass: "bg-zinc-100",
        textClass: "text-zinc-300",
    },
    {
        id: 2,
        name: "Drop Shoulder Tee",
        category: "Tees",
        tag: "Premium fit",
        price: "Price TBA",
        initials: "EE",
        panelClass: "bg-zinc-200",
        textClass: "text-zinc-400",
    },
    {
        id: 3,
        name: "Fallen Sweatshirt",
        category: "Sweatshirts",
        tag: "Limited edition",
        price: "Price TBA",
        initials: "EE",
        panelClass: "bg-zinc-950",
        textClass: "text-white",
    },
    {
        id: 4,
        name: "Michael Jackson Sweatshirt",
        category: "Sweatshirts",
        tag: "Graphic edition",
        price: "Price TBA",
        initials: "MJ",
        panelClass: "bg-zinc-800",
        textClass: "text-white",
    },
    {
        id: 5,
        name: "STFU Edition Sweatshirt",
        category: "Sweatshirts",
        tag: "Graphic edition",
        price: "Price TBA",
        initials: "STFU*",
        panelClass: "bg-zinc-200",
        textClass: "text-zinc-950",
    },
    ];

    export default function ShopPage() {
        const [category, setCategory] = useState("All");
        const [search, setSearch] = useState("");

        const filteredProducts = products.filter((product) => {
        const matchesCategory =
        category === "All" || product.category === category;
        const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    return (
        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-zinc-500">
            ESTE Attire
        </p>
        <h1 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Shop all
        </h1>
        <p className="mt-3 max-w-xl text-zinc-600">
            Premium tees and limited graphic sweatshirts.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2">
            {["All", "Tees", "Sweatshirts"].map((item) => (
    <button
        key={item}
        onClick={() => setCategory(item)}
        className={
        category === item
            ? "bg-zinc-950 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white"
            : "border border-zinc-300 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-zinc-950"
        }
    >
        {item}
    </button>
    ))}
            </div>
    <input
    type="search"
    placeholder="Search products..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
    className="w-full border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-950 sm:max-w-xs"
    />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
            <article
                key={product.id}
                className="group border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
                <div
                className={`flex aspect-[4/5] items-center justify-center ${product.panelClass}`}
                >
                <span
                    className={`text-5xl font-black tracking-tighter transition group-hover:scale-110 ${product.textClass}`}
                >
                    {product.initials}
                </span>
                </div>
                <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
                    {product.tag}
                </p>
                <h2 className="mt-2 font-bold uppercase">{product.name}</h2>
                <p className="mt-1 text-sm text-zinc-500">{product.price}</p>
                <Link
                    href="#"
                    className="mt-4 block bg-zinc-950 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800"
                >
                    View product
                </Link>
                </div>
            </article>
            ))}
        </div>
        {filteredProducts.length === 0 && (
  <p className="mt-10 text-center text-zinc-500">
    No products found. Try another search.
  </p>
)}
        </section>
    );
    }