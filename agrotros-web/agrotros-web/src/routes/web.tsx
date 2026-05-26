import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search, MapPin, Bell, Heart, ShoppingCart, ChevronRight, ChevronLeft,
  Zap, Leaf, Truck, ShieldCheck, Star, Tag, Wallet, Package,
  Facebook, Instagram, Twitter, Youtube, Mail, Phone, ChevronDown,
} from "lucide-react";
import { products } from "@/lib/products";
import farmerImg from "@/assets/hero-farmer.jpeg";
import cashewImg from "@/assets/hero-cashew.jpg";
import makhanaImg from "@/assets/hero-makhana.webp";
import deliveryImg from "@/assets/illust-delivery.jpg";

export const Route = createFileRoute("/web")({
  head: () => ({
    meta: [
      { title: "Agrotros — Farm Fresh Delivered | Web Dashboard" },
      { name: "description", content: "Shop fresh, organic produce direct from 2,400+ verified farmers. Delivered in 15 minutes." },
    ],
  }),
  component: WebDashboard,
});

const categories = [
  { name: "Vegetables", emoji: "🥬", color: "oklch(0.94 0.06 145)" },
  { name: "Fruits", emoji: "🍇", color: "oklch(0.94 0.06 30)" },
  { name: "Leafy Greens", emoji: "🌿", color: "oklch(0.93 0.07 140)" },
  { name: "Grains & Rice", emoji: "🌾", color: "oklch(0.95 0.05 80)" },
  { name: "Pulses & Dals", emoji: "🫘", color: "oklch(0.94 0.05 60)" },
  { name: "Herbs", emoji: "🌱", color: "oklch(0.93 0.07 155)" },
  { name: "Dairy & Eggs", emoji: "🥛", color: "oklch(0.96 0.02 220)" },
  { name: "Spices", emoji: "🌶️", color: "oklch(0.94 0.07 30)" },
];

function WebDashboard() {
  const featured = products.slice(0, 4);
  const trending = products.slice(2, 8);
  const recent = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-[oklch(0.98_0.005_130)]">
      {/* ===== Top utility bar ===== */}
      <div className="bg-[oklch(0.22_0.02_150)] text-white text-[12px]">
        <div className="max-w-[1280px] mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5 opacity-90">
            <span className="inline-flex items-center gap-1.5"><Truck size={13}/> Free delivery on orders above ₹499</span>
            <span className="hidden md:inline-flex items-center gap-1.5"><ShieldCheck size={13}/> 100% farm-verified produce</span>
          </div>
          <div className="hidden md:flex items-center gap-5 opacity-90">
            <a className="hover:text-white/100" href="#">Help</a>
            <a className="hover:text-white/100" href="#">Become a Seller</a>
            <a className="hover:text-white/100" href="#">Download App</a>
          </div>
        </div>
      </div>

      {/* ===== Header ===== */}
      <header className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center gap-6">
          <Link to="/web" className="flex items-center gap-2 shrink-0">
            <div className="h-10 w-10 rounded-xl grad-hero grid place-items-center text-white text-[18px] font-extrabold">A</div>
            <div className="leading-tight">
              <div className="text-[18px] font-extrabold tracking-tight text-foreground">Agrotros</div>
              <div className="text-[10.5px] text-muted-foreground font-semibold -mt-0.5">FARM FRESH · 15 MIN</div>
            </div>
          </Link>

          <button className="hidden lg:flex items-center gap-2 px-3 h-11 rounded-xl bg-[oklch(0.96_0.005_130)] hover:bg-[oklch(0.94_0.005_130)] transition-colors text-[13px]">
            <MapPin size={16} className="text-brand"/>
            <div className="text-left leading-tight">
              <div className="text-[10.5px] text-muted-foreground font-semibold">Deliver to</div>
              <div className="font-bold truncate max-w-[170px]">Hinjewadi, Pune</div>
            </div>
            <ChevronDown size={14} className="text-muted-foreground"/>
          </button>

          <div className="flex-1 max-w-2xl relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <input
              placeholder='Search "alphonso mango", "organic carrots"…'
              className="w-full h-11 pl-11 pr-32 rounded-xl border border-border bg-[oklch(0.98_0.005_130)] focus:bg-white focus:border-brand outline-none text-[13.5px]"
            />
            <button className="absolute right-1.5 top-1.5 h-8 px-4 rounded-lg bg-brand text-white text-[12.5px] font-bold">Search</button>
          </div>

          <nav className="flex items-center gap-1 ml-auto">
            <Link to="/web/notifications" className="h-11 w-11 grid place-items-center rounded-xl hover:bg-[oklch(0.96_0.005_130)] relative">
              <Bell size={19}/>
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-accent"/>
            </Link>
            <Link to="/web/wishlist" className="h-11 w-11 grid place-items-center rounded-xl hover:bg-[oklch(0.96_0.005_130)]">
              <Heart size={19}/>
            </Link>
            <Link to="/cart" className="h-11 px-4 rounded-xl bg-brand-soft text-brand font-bold text-[13px] inline-flex items-center gap-2">
              <ShoppingCart size={17}/> Cart · 3
            </Link>
            <Link to="/profile" className="ml-2 h-11 pl-1.5 pr-3 rounded-xl border border-border inline-flex items-center gap-2 hover:bg-[oklch(0.98_0.005_130)]">
              <span className="h-8 w-8 grid place-items-center rounded-lg bg-brand text-white text-[12px] font-bold">AK</span>
              <div className="leading-tight text-left">
                <div className="text-[10px] text-muted-foreground font-semibold">Hi,</div>
                <div className="text-[12px] font-bold">Aarav</div>
              </div>
            </Link>
          </nav>
        </div>

        {/* Category nav */}
        <div className="border-t border-border bg-white">
          <div className="max-w-[1280px] mx-auto px-6 h-12 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {["All Categories", "Today's Deals", "Vegetables", "Fruits", "Leafy", "Grains", "Dairy", "Organic", "Subscriptions", "Recipes"].map((c, i) => (
              <a key={c} href="#" className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap ${i===0?"bg-brand text-white":"text-foreground hover:bg-[oklch(0.96_0.005_130)]"}`}>
                {c}
              </a>
            ))}
            <span className="ml-auto inline-flex items-center gap-1.5 text-[12px] text-brand font-bold">
              <Zap size={13} fill="currentColor"/> 15-min delivery active
            </span>
          </div>
        </div>
      </header>

      {/* ===== Main grid ===== */}
      <main className="max-w-[1280px] mx-auto px-6 py-7">
        {/* Hero row: sidebar + hero + side promo */}
        <section className="grid grid-cols-12 gap-5">
          {/* Left categories sidebar */}
          <aside className="col-span-3 hidden lg:block">
            <div className="card-soft p-2 sticky top-[140px]">
              <div className="px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">Shop by Category</div>
              {categories.map((c, i) => (
                <a key={c.name} href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold ${i===0?"bg-brand-soft text-brand":"hover:bg-[oklch(0.96_0.005_130)]"}`}>
                  <span className="h-9 w-9 grid place-items-center rounded-lg text-xl" style={{background: c.color}}>{c.emoji}</span>
                  <span className="flex-1">{c.name}</span>
                  <ChevronRight size={14} className="text-muted-foreground"/>
                </a>
              ))}
            </div>
          </aside>

          {/* Hero banner */}
          <div className="col-span-12 lg:col-span-6 flex">
            <div className="relative overflow-hidden rounded-3xl shadow-soft h-[380px] lg:h-auto w-full min-h-[380px]">
              <img src={farmerImg} alt="Farm fresh produce" className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent"/>
              <div className="relative h-full p-9 flex flex-col justify-end text-white max-w-[78%]">
                <span className="chip-orange chip w-fit text-[12px]">🌾 Harvested today · Delivered today</span>
                <h1 className="mt-3 text-[42px] leading-[1.05] font-extrabold tracking-tight">From the farm,<br/>to your kitchen<br/><span className="text-[oklch(0.85_0.18_75)]">in 15 minutes.</span></h1>
                <p className="mt-3 text-[14px] opacity-90 max-w-md">Direct from 2,400+ verified Indian farmers. Zero middlemen. Honest prices. Real freshness.</p>
                <div className="mt-5 flex items-center gap-3">
                  <button className="h-12 px-6 rounded-xl bg-white text-brand-dark font-extrabold text-[13.5px] shadow-soft">Shop fresh now</button>
                  <button className="h-12 px-5 rounded-xl border border-white/30 text-white font-semibold text-[13px] backdrop-blur-sm">Meet our farmers →</button>
                </div>
                <div className="absolute top-6 right-6 flex items-center gap-1.5">
                  <button className="h-8 w-8 grid place-items-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"><ChevronLeft size={16}/></button>
                  <button className="h-8 w-8 grid place-items-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"><ChevronRight size={16}/></button>
                </div>
              </div>
            </div>
          </div>

          {/* Right side promos */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-3xl h-[182px] lg:h-auto lg:flex-1">
              <img src={cashewImg} alt="Dry fruits" className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"/>
              <div className="relative h-full p-5 flex flex-col justify-end text-white">
                <div className="text-[10.5px] font-extrabold opacity-90 tracking-wider">DRY FRUITS</div>
                <div className="text-[20px] font-extrabold leading-tight mt-0.5">Up to 30% off</div>
                <div className="text-[11.5px] opacity-90 mt-0.5">Premium cashews & almonds</div>
                <button className="mt-2.5 self-start text-[11.5px] font-bold bg-white/95 text-foreground px-3 py-1.5 rounded-lg">Shop now →</button>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl h-[182px] lg:h-auto lg:flex-1">
              <img src={makhanaImg} alt="Healthy snacks" className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"/>
              <div className="relative h-full p-5 flex flex-col justify-end text-white">
                <div className="text-[10.5px] font-extrabold opacity-90 tracking-wider">HEALTHY SNACKS</div>
                <div className="text-[20px] font-extrabold leading-tight mt-0.5">Makhana from ₹99</div>
                <div className="text-[11.5px] opacity-90 mt-0.5">Roasted, light & guilt-free</div>
                <button className="mt-2.5 self-start text-[11.5px] font-bold bg-white/95 text-foreground px-3 py-1.5 rounded-lg">Explore →</button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Trust strip ===== */}
        <section className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Zap, label: "15-min delivery", sub: "On 8,000+ items in your city" },
            { icon: ShieldCheck, label: "Farm-verified", sub: "2,400+ certified farmers" },
            { icon: Leaf, label: "Pesticide tested", sub: "Lab-checked every batch" },
            { icon: Wallet, label: "Honest pricing", sub: "Farmers earn 2× more" },
          ].map(({icon: Icon, label, sub}) => (
            <div key={label} className="card-soft p-4 flex items-center gap-3">
              <span className="h-12 w-12 grid place-items-center rounded-2xl bg-brand-soft text-brand"><Icon size={20}/></span>
              <div className="leading-tight">
                <div className="text-[14px] font-extrabold">{label}</div>
                <div className="text-[11.5px] text-muted-foreground mt-0.5">{sub}</div>
              </div>
            </div>
          ))}
        </section>

        {/* ===== Categories grid ===== */}
        <section className="mt-9">
          <SectionHead title="Shop by category" sub="Fresh picks across every aisle" link="View all"/>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3 mt-4">
            {categories.map((c) => (
              <a key={c.name} href="#" className="card-soft p-3 flex flex-col items-center gap-2 hover:shadow-soft transition-shadow group">
                <div className="h-20 w-full rounded-2xl grid place-items-center text-4xl group-hover:scale-105 transition-transform" style={{background: c.color}}>{c.emoji}</div>
                <div className="text-[12px] font-bold text-center">{c.name}</div>
              </a>
            ))}
          </div>
        </section>

        {/* ===== Featured products ===== */}
        <section className="mt-9">
          <SectionHead title="Farm fresh today" sub="Harvested this morning, on your doorstep by evening" link="See all"/>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {featured.map((p) => <DesktopProductCard key={p.id} product={p}/>)}
          </div>
        </section>

        {/* ===== Subscription banner ===== */}
        <section className="mt-9 relative overflow-hidden rounded-3xl grad-hero text-white p-8 md:p-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <span className="chip-orange chip w-fit">AGROTROS PLUS</span>
            <h3 className="mt-3 text-[30px] font-extrabold leading-tight tracking-tight">Free delivery, every day.<br/>Plus 5% cashback.</h3>
            <p className="mt-2 text-[13.5px] opacity-90 max-w-md">Unlimited free deliveries, exclusive member prices, early access to seasonal harvests, and priority 10-min slots.</p>
            <div className="mt-5 flex items-center gap-3">
              <button className="h-12 px-6 rounded-xl bg-white text-brand-dark font-extrabold text-[13.5px]">Try free for 30 days</button>
              <span className="text-[12px] opacity-90">Then ₹99/month · Cancel anytime</span>
            </div>
          </div>
          <div className="relative h-[220px] hidden md:block">
            <img src={deliveryImg} alt="Delivery" className="absolute inset-0 w-full h-full object-contain"/>
          </div>
        </section>

        {/* ===== Trending ===== */}
        <section className="mt-9">
          <SectionHead title="Trending in your area" sub="Loved by 12,000+ Pune households this week" link="See all"/>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4">
            {trending.map((p) => <CompactProductCard key={p.id} product={p}/>)}
          </div>
        </section>

        {/* ===== Buy again + offers split ===== */}
        <section className="mt-9 grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 card-soft p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[18px] font-extrabold">Buy it again</h3>
                <p className="text-[12px] text-muted-foreground mt-0.5">Pick up where you left off</p>
              </div>
              <Link to="/orders" className="text-[12.5px] font-bold text-brand inline-flex items-center gap-1">View orders <ChevronRight size={14}/></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {recent.map((p) => (
                <Link to="/product/$id" params={{id: p.id}} key={p.id} className="flex items-center gap-3 p-2.5 rounded-2xl border border-border hover:border-brand hover:bg-brand-soft/30 transition-colors">
                  <img src={p.image} alt={p.name} className="h-14 w-14 rounded-xl object-cover"/>
                  <div className="flex-1 min-w-0 leading-tight">
                    <div className="text-[12.5px] font-bold truncate">{p.name}</div>
                    <div className="text-[10.5px] text-muted-foreground">{p.unit}</div>
                    <div className="text-[12.5px] font-extrabold mt-0.5">₹{p.price}</div>
                  </div>
                  <button className="h-8 w-8 grid place-items-center rounded-lg bg-brand text-white shrink-0">+</button>
                </Link>
              ))}
            </div>
          </div>

          <div className="card-soft p-5 grad-cream">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={16} className="text-accent"/>
              <h3 className="text-[15px] font-extrabold">Coupons for you</h3>
            </div>
            <div className="space-y-2.5">
              {[
                { code: "FRESH50", desc: "₹50 off on orders above ₹299", tag: "Best for veggies" },
                { code: "PLUS20", desc: "20% off on Agrotros Plus annual plan", tag: "Limited time" },
                { code: "MANGO10", desc: "₹100 off on Alphonso boxes", tag: "Seasonal" },
              ].map((c) => (
                <div key={c.code} className="bg-white rounded-xl p-3 border border-border flex items-center gap-3">
                  <div className="h-11 w-11 grid place-items-center rounded-lg bg-brand text-white text-[10px] font-extrabold tracking-wide rotate-[-4deg]">{c.code.slice(0,4)}</div>
                  <div className="flex-1 leading-tight">
                    <div className="text-[12.5px] font-bold">{c.desc}</div>
                    <div className="text-[10.5px] text-muted-foreground">{c.tag} · Code {c.code}</div>
                  </div>
                  <button className="text-[11px] font-extrabold text-brand">APPLY</button>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-white border border-dashed border-brand/40 flex items-center gap-2.5">
              <Package size={16} className="text-brand"/>
              <div className="text-[11.5px] flex-1">Track your last order — <span className="font-bold">arriving in 12 mins</span></div>
              <Link to="/tracking" className="text-[11px] font-extrabold text-brand">TRACK →</Link>
            </div>
          </div>
        </section>

        {/* ===== Farmer story ===== */}
        <section className="mt-9 card-soft overflow-hidden grid md:grid-cols-2">
          <div className="relative h-[280px] md:h-auto">
            <img src={farmerImg} alt="Verified farmer" className="absolute inset-0 w-full h-full object-cover"/>
          </div>
          <div className="p-8 md:p-10">
            <span className="chip">FARMER STORY</span>
            <h3 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight">Meet Ramesh from Nashik.<br/>Your onions came from his farm.</h3>
            <p className="mt-3 text-[13.5px] text-muted-foreground leading-relaxed">Ramesh has farmed 4 acres for 22 years. Through Agrotros, he now earns 2.3× what local mandis paid him — and you get onions picked less than 18 hours ago.</p>
            <div className="mt-5 grid grid-cols-3 gap-4">
              {[
                {n: "2,400+", l: "Verified farmers"},
                {n: "₹18 Cr+", l: "Paid to farms"},
                {n: "4.8 ★", l: "Avg. customer rating"},
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-[22px] font-extrabold text-brand">{s.n}</div>
                  <div className="text-[11px] text-muted-foreground font-semibold">{s.l}</div>
                </div>
              ))}
            </div>
            <button className="mt-6 h-11 px-5 rounded-xl bg-brand text-white font-bold text-[13px]">Read more stories →</button>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="mt-12 bg-[oklch(0.18_0.02_150)] text-white/80">
        <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8 text-[13px]">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center text-white text-[18px] font-extrabold">A</div>
              <div className="text-white text-[18px] font-extrabold">Agrotros</div>
            </div>
            <p className="mt-3 text-[12.5px] max-w-xs leading-relaxed">India's farm-to-customer marketplace. Better prices for farmers, fresher produce for you.</p>
            <div className="mt-4 flex items-center gap-2">
              {[Facebook, Instagram, Twitter, Youtube].map((I, i) => (
                <a key={i} href="#" className="h-9 w-9 grid place-items-center rounded-lg bg-white/10 hover:bg-white/20"><I size={15}/></a>
              ))}
            </div>
          </div>
          {[
            {h: "Shop", l: ["Vegetables", "Fruits", "Grains", "Dairy", "Subscriptions"]},
            {h: "Company", l: ["About us", "Our farmers", "Careers", "Press", "Sustainability"]},
            {h: "Help", l: ["FAQs", "Track order", "Returns", "Contact", "Bulk orders"]},
          ].map((col) => (
            <div key={col.h}>
              <div className="text-white text-[13px] font-extrabold mb-3">{col.h}</div>
              <ul className="space-y-2 text-[12.5px]">
                {col.l.map((x) => <li key={x}><a href="#" className="hover:text-white">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11.5px]">
            <div>© 2026 Agrotros Technologies Pvt Ltd · Made with 🌾 in Pune</div>
            <div className="flex items-center gap-4 opacity-90">
              <span className="inline-flex items-center gap-1.5"><Mail size={12}/> hello@agrotros.in</span>
              <span className="inline-flex items-center gap-1.5"><Phone size={12}/> 1800-200-FARM</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({title, sub, link}: {title: string; sub?: string; link?: string}) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h2 className="text-[22px] font-extrabold tracking-tight">{title}</h2>
        {sub && <p className="text-[12.5px] text-muted-foreground mt-1">{sub}</p>}
      </div>
      {link && <a href="#" className="text-[12.5px] font-bold text-brand inline-flex items-center gap-1">{link} <ChevronRight size={14}/></a>}
    </div>
  );
}

function DesktopProductCard({product: p}: {product: typeof products[number]}) {
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return (
    <Link to="/product/$id" params={{id: p.id}} className="card-soft overflow-hidden group hover:shadow-soft transition-shadow flex flex-col">
      <div className="relative bg-[oklch(0.97_0.01_130)] aspect-square overflow-hidden">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
        {p.badge && <span className="absolute top-3 left-3 chip text-[10px] !py-1">{p.badge}</span>}
        {off > 0 && <span className="absolute top-3 right-3 bg-accent text-white text-[10.5px] font-extrabold px-2 py-1 rounded-md">-{off}%</span>}
        <button className="absolute bottom-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white shadow-soft hover:bg-brand hover:text-white transition-colors">
          <Heart size={15}/>
        </button>
      </div>
      <div className="p-3.5 flex-1 flex flex-col">
        <div className="text-[10.5px] text-brand font-bold inline-flex items-center gap-1"><Zap size={10} fill="currentColor"/> {p.delivery}</div>
        <div className="text-[14px] font-extrabold mt-1 leading-tight line-clamp-1">{p.name}</div>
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
          <button className="h-9 px-3.5 rounded-lg bg-brand-soft text-brand font-extrabold text-[12px] hover:bg-brand hover:text-white transition-colors">ADD</button>
        </div>
      </div>
    </Link>
  );
}

function CompactProductCard({product: p}: {product: typeof products[number]}) {
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return (
    <Link to="/product/$id" params={{id: p.id}} className="card-soft overflow-hidden group">
      <div className="relative bg-[oklch(0.97_0.01_130)] aspect-square">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
        {off > 0 && <span className="absolute top-2 left-2 bg-accent text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded">-{off}%</span>}
      </div>
      <div className="p-2.5">
        <div className="text-[12px] font-bold leading-tight line-clamp-1">{p.name}</div>
        <div className="text-[10.5px] text-muted-foreground">{p.unit}</div>
        <div className="flex items-center justify-between mt-1.5">
          <div>
            <span className="text-[13px] font-extrabold">₹{p.price}</span>
            <span className="text-[10px] text-muted-foreground line-through ml-1">₹{p.mrp}</span>
          </div>
          <button className="h-7 px-2.5 rounded-md bg-brand text-white text-[10.5px] font-extrabold">+ ADD</button>
        </div>
      </div>
    </Link>
  );
}
