import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Bell, Package, Tag, Truck, Heart, Sparkles, AlertCircle, RefreshCw,
  Check, Settings, ChevronRight,
} from "lucide-react";
import { WebShell, PageHeader } from "@/components/WebShell";

export const Route = createFileRoute("/web/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — Agrotros" },
      { name: "description", content: "Order updates, deals, and delivery alerts in one place." },
    ],
  }),
  component: NotificationsPage,
});

type Kind = "order" | "delivery" | "offer" | "wishlist" | "system";
type Notif = {
  id: string;
  kind: Kind;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
  link?: { label: string; to: "/orders" | "/tracking" | "/cart" | "/web/wishlist" | "/web" };
};

const sample: Notif[] = [
  { id: "1", kind: "delivery", title: "Your order is on the way", body: "Rider Suresh is 8 mins away with order #AG2841. OTP: 4729.", time: "Just now", unread: true, link: { label: "Track live", to: "/tracking" } },
  { id: "2", kind: "order", title: "Order delivered", body: "Order #AG2820 (Tomatoes, Onions) delivered. Rate your experience.", time: "2 hr ago", unread: true, link: { label: "View order", to: "/orders" } },
  { id: "3", kind: "offer", title: "30% off on dry fruits today", body: "Premium cashews and almonds direct from Karnataka farms.", time: "5 hr ago", unread: true, link: { label: "Shop deals", to: "/web" } },
  { id: "4", kind: "wishlist", title: "Alphonso Mangoes back in stock", body: "Your wishlist item is available again — limited boxes.", time: "Yesterday", link: { label: "View wishlist", to: "/web/wishlist" } },
  { id: "5", kind: "system", title: "Address verified", body: "B-204, Hinjewadi Phase 1 is now your default delivery address.", time: "2 days ago" },
  { id: "6", kind: "offer", title: "Agrotros Plus — 30 days free", body: "Unlock free delivery and 5% cashback on every order.", time: "3 days ago", link: { label: "Try free", to: "/web" } },
];

type State = "loading" | "error" | "empty" | "ready";
type Tab = "all" | "orders" | "offers" | "system";

function NotificationsPage() {
  const [state, setState] = useState<State>("loading");
  const [items, setItems] = useState<Notif[]>([]);
  const [tab, setTab] = useState<Tab>("all");

  useEffect(() => {
    let cancelled = false;
    setState("loading");
    const t = setTimeout(() => {
      if (cancelled) return;
      setItems(sample);
      setState("ready");
    }, 900);
    return () => { cancelled = true; clearTimeout(t); };
  }, []);

  const retry = () => {
    setState("loading");
    setTimeout(() => { setItems(sample); setState("ready"); }, 900);
  };

  const markAllRead = () => setItems((xs) => xs.map((n) => ({ ...n, unread: false })));
  const clearAll = () => { setItems([]); setState("empty"); };
  const dismiss = (id: string) => {
    setItems((xs) => {
      const next = xs.filter((n) => n.id !== id);
      if (next.length === 0) setState("empty");
      return next;
    });
  };

  const filtered = items.filter((n) => {
    if (tab === "all") return true;
    if (tab === "orders") return n.kind === "order" || n.kind === "delivery";
    if (tab === "offers") return n.kind === "offer" || n.kind === "wishlist";
    return n.kind === "system";
  });

  const unreadCount = items.filter((n) => n.unread).length;

  return (
    <WebShell active="notifications">
      <main className="max-w-[1280px] mx-auto px-6 py-8">
        <PageHeader
          icon={<Bell size={24}/>}
          title="Notifications"
          subtitle={state === "ready" ? `${unreadCount} unread · stay on top of orders, deals and updates` : "Order updates, deals and account alerts"}
          action={state === "ready" && items.length > 0 && (
            <div className="flex items-center gap-2">
              <button onClick={markAllRead} className="h-10 px-3.5 rounded-lg border border-border bg-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"><Check size={14}/> Mark all read</button>
              <button onClick={clearAll} className="h-10 px-3.5 rounded-lg border border-border bg-white text-[12.5px] font-semibold">Clear all</button>
              <button className="h-10 w-10 grid place-items-center rounded-lg border border-border bg-white"><Settings size={15}/></button>
            </div>
          )}
        />

        <div className="grid lg:grid-cols-[1fr_320px] gap-6 mt-7">
          <div>
            {/* Tabs */}
            {state === "ready" && items.length > 0 && (
              <div className="flex items-center gap-2 mb-4 overflow-x-auto no-scrollbar">
                {([
                  { k: "all", label: "All", count: items.length },
                  { k: "orders", label: "Orders", count: items.filter(n => n.kind==="order"||n.kind==="delivery").length },
                  { k: "offers", label: "Offers", count: items.filter(n => n.kind==="offer"||n.kind==="wishlist").length },
                  { k: "system", label: "System", count: items.filter(n => n.kind==="system").length },
                ] as const).map((t) => (
                  <button key={t.k} onClick={() => setTab(t.k)} className={`h-9 px-4 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 whitespace-nowrap border ${tab===t.k?"bg-brand text-white border-brand":"bg-white text-foreground border-border hover:bg-[oklch(0.97_0.005_130)]"}`}>
                    {t.label}
                    <span className={`text-[10.5px] px-1.5 py-0.5 rounded ${tab===t.k?"bg-white/20":"bg-[oklch(0.96_0.005_130)] text-muted-foreground"}`}>{t.count}</span>
                  </button>
                ))}
              </div>
            )}

            {state === "loading" && <NotifSkeleton/>}
            {state === "error" && <ErrorState onRetry={retry}/>}
            {state === "empty" && <EmptyNotifs/>}
            {state === "ready" && filtered.length === 0 && <EmptyTab/>}
            {state === "ready" && filtered.length > 0 && (
              <div className="space-y-2.5">
                {filtered.map((n) => <NotifRow key={n.id} n={n} onDismiss={dismiss}/>)}
              </div>
            )}
          </div>

          {/* Right rail */}
          <aside className="space-y-4">
            <div className="card-soft p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <Settings size={16} className="text-brand"/>
                <h3 className="text-[14px] font-extrabold">Notification preferences</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Order & delivery updates", desc: "Status, OTP, rider info", on: true },
                  { label: "Deals & offers", desc: "Personalised promos and coupons", on: true },
                  { label: "Wishlist alerts", desc: "Back in stock & price drops", on: true },
                  { label: "Email digest", desc: "Weekly summary every Sunday", on: false },
                ].map((p) => (
                  <label key={p.label} className="flex items-start justify-between gap-3 cursor-pointer">
                    <div className="leading-tight">
                      <div className="text-[12.5px] font-bold">{p.label}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{p.desc}</div>
                    </div>
                    <span className={`mt-0.5 h-5 w-9 rounded-full relative shrink-0 transition-colors ${p.on?"bg-brand":"bg-[oklch(0.9_0.005_130)]"}`}>
                      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-soft transition-all ${p.on?"left-[18px]":"left-0.5"}`}/>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="card-soft p-5 grad-cream">
              <Sparkles size={18} className="text-accent"/>
              <h3 className="mt-2 text-[14px] font-extrabold">Quieter inbox</h3>
              <p className="text-[11.5px] text-muted-foreground mt-1">Use Do Not Disturb between 10pm – 7am to pause non-urgent alerts.</p>
              <button className="mt-3 h-9 px-3 rounded-lg bg-white border border-border text-[11.5px] font-bold">Schedule DND →</button>
            </div>
          </aside>
        </div>
      </main>
    </WebShell>
  );
}

const KIND_META: Record<Kind, { icon: React.ComponentType<{ size?: number }>; bg: string; fg: string; label: string }> = {
  order:    { icon: Package, bg: "bg-brand-soft", fg: "text-brand", label: "Order" },
  delivery: { icon: Truck,   bg: "bg-[oklch(0.96_0.05_220)]", fg: "text-[oklch(0.45_0.15_230)]", label: "Delivery" },
  offer:    { icon: Tag,     bg: "bg-[oklch(0.96_0.05_70)]", fg: "text-[oklch(0.55_0.18_50)]", label: "Offer" },
  wishlist: { icon: Heart,   bg: "bg-[oklch(0.96_0.05_15)]", fg: "text-[oklch(0.55_0.20_20)]", label: "Wishlist" },
  system:   { icon: Bell,    bg: "bg-[oklch(0.95_0.005_130)]", fg: "text-muted-foreground", label: "System" },
};

function NotifRow({ n, onDismiss }: { n: Notif; onDismiss: (id: string) => void }) {
  const meta = KIND_META[n.kind];
  const Icon = meta.icon;
  return (
    <div className={`card-soft p-4 flex items-start gap-4 group hover:shadow-soft transition-shadow ${n.unread ? "border-l-4 border-l-brand" : ""}`}>
      <span className={`h-11 w-11 grid place-items-center rounded-2xl shrink-0 ${meta.bg} ${meta.fg}`}><Icon size={18}/></span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[10px] font-extrabold uppercase tracking-wider ${meta.fg}`}>{meta.label}</span>
          {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-brand"/>}
          <span className="text-[11px] text-muted-foreground ml-auto">{n.time}</span>
        </div>
        <div className="text-[14px] font-extrabold mt-1 leading-tight">{n.title}</div>
        <p className="text-[12.5px] text-muted-foreground mt-0.5 leading-relaxed">{n.body}</p>
        {n.link && (
          <Link to={n.link.to} className="mt-2 inline-flex items-center gap-1 text-[12px] font-extrabold text-brand">
            {n.link.label} <ChevronRight size={13}/>
          </Link>
        )}
      </div>
      <button onClick={() => onDismiss(n.id)} aria-label="Dismiss" className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 grid place-items-center rounded-lg hover:bg-[oklch(0.96_0.005_130)] text-muted-foreground text-[18px] leading-none shrink-0">×</button>
    </div>
  );
}

function NotifSkeleton() {
  return (
    <div className="space-y-2.5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card-soft p-4 flex items-start gap-4">
          <div className="skeleton h-11 w-11 !rounded-2xl shrink-0"/>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <div className="skeleton h-3 w-16"/>
              <div className="skeleton h-3 w-12 ml-auto"/>
            </div>
            <div className="skeleton h-4 w-2/3"/>
            <div className="skeleton h-3 w-full"/>
            <div className="skeleton h-3 w-1/2"/>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyNotifs() {
  return (
    <div className="card-soft p-12 text-center">
      <div className="h-24 w-24 mx-auto rounded-3xl grad-cream grid place-items-center text-[44px]">🔔</div>
      <h2 className="mt-5 text-[22px] font-extrabold tracking-tight">You're all caught up</h2>
      <p className="mt-2 text-[13.5px] text-muted-foreground max-w-md mx-auto">
        No new notifications right now. We'll ping you the moment your order moves or a deal drops.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/web" className="h-11 px-5 rounded-xl bg-brand text-white font-extrabold text-[13px]">Continue shopping</Link>
        <Link to="/orders" className="h-11 px-5 rounded-xl border border-border bg-white font-semibold text-[13px]">View orders</Link>
      </div>
    </div>
  );
}

function EmptyTab() {
  return (
    <div className="card-soft p-10 text-center">
      <div className="h-16 w-16 mx-auto rounded-2xl bg-brand-soft text-brand grid place-items-center"><Bell size={26}/></div>
      <h3 className="mt-4 text-[16px] font-extrabold">Nothing here yet</h3>
      <p className="mt-1 text-[12.5px] text-muted-foreground">No notifications match this filter.</p>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="card-soft p-12 text-center border border-destructive/20">
      <div className="h-20 w-20 mx-auto rounded-3xl bg-destructive/10 text-destructive grid place-items-center"><AlertCircle size={36}/></div>
      <h2 className="mt-5 text-[20px] font-extrabold tracking-tight">Couldn't load notifications</h2>
      <p className="mt-2 text-[13px] text-muted-foreground max-w-md mx-auto">Something went wrong on our end. Please try again in a moment.</p>
      <button onClick={onRetry} className="mt-5 h-11 px-5 rounded-xl bg-brand text-white font-extrabold text-[13px] inline-flex items-center gap-2"><RefreshCw size={14}/> Try again</button>
    </div>
  );
}
