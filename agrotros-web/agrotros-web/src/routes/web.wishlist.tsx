import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Star, Zap, Trash2, ShoppingCart, AlertCircle, RefreshCw, Sparkles, Filter, ArrowUpDown } from "lucide-react";
import { WebShell, PageHeader } from "@/components/WebShell";
import { products, type Product } from "@/lib/products";

export const Route = createFileRoute("/web/wishlist")({
  head: () => ({
    meta: [
      { title: "My Wishlist — Agrotros" },
      { name: "description", content: "Your saved farm-fresh items, ready to add to cart." },
    ],
  }),
  component: WishlistPage,
});

type State = "loading" | "error" | "empty" | "ready";

function WishlistPage() {
  const [state, setState] = useState<State>("loading");
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    let cancelled = false;
    setState("loading");
    const t = setTimeout(() => {
      if (cancelled) return;
      // Simulated load — switch to "empty" or "error" via the toolbar buttons.
      setItems(products.slice(0, 5));
      setState("ready");
    }, 900);
    return () => { cancelled = true; clearTimeout(t); };
  }, []);

  const retry = () => {
    setState("loading");
    setTimeout(() => { setItems(products.slice(0, 5)); setState("ready"); }, 900);
  };

  const remove = (id: string) => {
    const next = items.filter((p) => p.id !== id);
    setItems(next);
    if (next.length === 0) setState("empty");
  };

  return (
    <WebShell active="wishlist">
      <main className="max-w-[1280px] mx-auto px-6 py-8">
        <PageHeader
          icon={<Heart size={24}/>}
          title="My Wishlist"
          subtitle={state === "ready" ? `${items.length} ${items.length === 1 ? "item" : "items"} saved · synced across devices` : "Your handpicked farm favourites"}
          action={state === "ready" && (
            <div className="flex items-center gap-2">
              <button className="h-10 px-3.5 rounded-lg border border-border bg-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 hover:bg-[oklch(0.97_0.005_130)]"><ArrowUpDown size={14}/> Sort</button>
              <button className="h-10 px-3.5 rounded-lg border border-border bg-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 hover:bg-[oklch(0.97_0.005_130)]"><Filter size={14}/> Filter</button>
              <button className="h-10 px-4 rounded-lg bg-brand text-white text-[12.5px] font-extrabold inline-flex items-center gap-1.5"><ShoppingCart size={14}/> Add all to cart</button>
            </div>
          )}
        />

        <div className="mt-7">
          {state === "loading" && <WishlistSkeleton/>}
          {state === "error" && <ErrorState onRetry={retry}/>}
          {state === "empty" && <EmptyWishlist/>}
          {state === "ready" && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map((p) => <WishlistCard key={p.id} product={p} onRemove={remove}/>)}
            </div>
          )}
        </div>

        {state === "ready" && <RecommendedRow/>}
      </main>
    </WebShell>
  );
}

function WishlistCard({ product: p, onRemove }: { product: Product; onRemove: (id: string) => void }) {
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return (
    <div className="card-soft overflow-hidden group flex flex-col">
      <div className="relative bg-[oklch(0.97_0.01_130)] aspect-square overflow-hidden">
        <Link to="/product/$id" params={{ id: p.id }}>
          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
        </Link>
        {p.badge && <span className="absolute top-3 left-3 chip text-[10px] !py-1">{p.badge}</span>}
        {off > 0 && <span className="absolute top-3 right-3 bg-accent text-white text-[10.5px] font-extrabold px-2 py-1 rounded-md">-{off}%</span>}
        <button onClick={() => onRemove(p.id)} aria-label="Remove from wishlist" className="absolute bottom-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white shadow-soft hover:bg-destructive hover:text-white transition-colors">
          <Trash2 size={15}/>
        </button>
      </div>
      <div className="p-3.5 flex-1 flex flex-col">
        <div className="text-[10.5px] text-brand font-bold inline-flex items-center gap-1"><Zap size={10} fill="currentColor"/> {p.delivery}</div>
        <Link to="/product/$id" params={{ id: p.id }} className="text-[14px] font-extrabold mt-1 leading-tight line-clamp-1">{p.name}</Link>
        <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{p.sub} · {p.unit}</div>
        <div className="flex items-center gap-1 mt-1.5 text-[11px]">
          <span className="inline-flex items-center gap-0.5 bg-brand text-white px-1.5 py-0.5 rounded font-bold"><Star size={9} fill="currentColor"/>{p.rating}</span>
          <span className="text-muted-foreground">({p.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <div className="leading-tight">
            <div className="text-[16px] font-extrabold">₹{p.price}</div>
            <div className="text-[10.5px] text-muted-foreground line-through">₹{p.mrp}</div>
          </div>
          <button className="h-9 px-3.5 rounded-lg bg-brand text-white font-extrabold text-[12px] inline-flex items-center gap-1.5"><ShoppingCart size={13}/> ADD</button>
        </div>
      </div>
    </div>
  );
}

function WishlistSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="card-soft overflow-hidden">
          <div className="skeleton aspect-square !rounded-none"/>
          <div className="p-3.5 space-y-2">
            <div className="skeleton h-3 w-20"/>
            <div className="skeleton h-4 w-3/4"/>
            <div className="skeleton h-3 w-1/2"/>
            <div className="flex items-center justify-between pt-2">
              <div className="skeleton h-5 w-14"/>
              <div className="skeleton h-9 w-16"/>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyWishlist() {
  return (
    <div className="card-soft p-12 text-center max-w-2xl mx-auto">
      <div className="h-24 w-24 mx-auto rounded-3xl grad-cream grid place-items-center text-[44px]">💚</div>
      <h2 className="mt-5 text-[22px] font-extrabold tracking-tight">Your wishlist is empty</h2>
      <p className="mt-2 text-[13.5px] text-muted-foreground max-w-md mx-auto">
        Tap the heart on any product to save it here. Your wishlist syncs across all your devices.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/web" className="h-11 px-5 rounded-xl bg-brand text-white font-extrabold text-[13px] inline-flex items-center gap-2">
          <Sparkles size={15}/> Explore farm fresh
        </Link>
        <Link to="/web" className="h-11 px-5 rounded-xl border border-border bg-white font-semibold text-[13px]">Browse categories</Link>
      </div>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="card-soft p-12 text-center max-w-2xl mx-auto border border-destructive/20">
      <div className="h-20 w-20 mx-auto rounded-3xl bg-destructive/10 text-destructive grid place-items-center"><AlertCircle size={36}/></div>
      <h2 className="mt-5 text-[20px] font-extrabold tracking-tight">We couldn't load your wishlist</h2>
      <p className="mt-2 text-[13px] text-muted-foreground max-w-md mx-auto">Check your internet connection and try again. Your saved items are safe.</p>
      <button onClick={onRetry} className="mt-5 h-11 px-5 rounded-xl bg-brand text-white font-extrabold text-[13px] inline-flex items-center gap-2"><RefreshCw size={14}/> Try again</button>
    </div>
  );
}

function RecommendedRow() {
  const recs = products.slice(4, 8);
  return (
    <section className="mt-10">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h3 className="text-[18px] font-extrabold tracking-tight">You might also love</h3>
          <p className="text-[12px] text-muted-foreground mt-0.5">Picked for you based on your wishlist</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {recs.map((p) => (
          <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="card-soft overflow-hidden group">
            <div className="relative bg-[oklch(0.97_0.01_130)] aspect-square">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
              <button className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white shadow-soft hover:bg-brand hover:text-white"><Heart size={15}/></button>
            </div>
            <div className="p-3">
              <div className="text-[13px] font-extrabold leading-tight line-clamp-1">{p.name}</div>
              <div className="text-[11px] text-muted-foreground">{p.unit}</div>
              <div className="text-[14px] font-extrabold mt-1">₹{p.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
