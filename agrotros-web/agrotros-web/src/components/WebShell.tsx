import { Link } from "@tanstack/react-router";
import {
  Search, MapPin, Bell, Heart, ShoppingCart, ChevronDown, Zap,
  Truck, ShieldCheck, Facebook, Instagram, Twitter, Youtube, Mail, Phone,
} from "lucide-react";

const navItems = ["All Categories", "Today's Deals", "Vegetables", "Fruits", "Leafy", "Grains", "Dairy", "Organic", "Subscriptions", "Recipes"];

export function WebShell({ children, active }: { children: React.ReactNode; active?: string }) {
  return (
    <div className="min-h-screen bg-[oklch(0.98_0.005_130)]">
      {/* Top utility */}
      <div className="bg-[oklch(0.22_0.02_150)] text-white text-[12px]">
        <div className="max-w-[1280px] mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5 opacity-90">
            <span className="inline-flex items-center gap-1.5"><Truck size={13}/> Free delivery on orders above ₹499</span>
            <span className="hidden md:inline-flex items-center gap-1.5"><ShieldCheck size={13}/> 100% farm-verified produce</span>
          </div>
          <div className="hidden md:flex items-center gap-5 opacity-90">
            <a className="hover:text-white" href="#">Help</a>
            <a className="hover:text-white" href="#">Become a Seller</a>
            <a className="hover:text-white" href="#">Download App</a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center gap-6">
          <Link to="/web" className="flex items-center gap-2 shrink-0">
            <div className="h-10 w-10 rounded-xl grad-hero grid place-items-center text-white text-[18px] font-extrabold">A</div>
            <div className="leading-tight">
              <div className="text-[18px] font-extrabold tracking-tight text-foreground">Agrotros</div>
              <div className="text-[10.5px] text-muted-foreground font-semibold -mt-0.5">FARM FRESH · 15 MIN</div>
            </div>
          </Link>

          <button type="button" className="hidden lg:flex items-center gap-2 px-3 h-11 rounded-xl bg-[oklch(0.96_0.005_130)] hover:bg-[oklch(0.94_0.005_130)] transition-colors text-[13px]">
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
            <button type="button" className="absolute right-1.5 top-1.5 h-8 px-4 rounded-lg bg-brand text-white text-[12.5px] font-bold">Search</button>
          </div>

          <nav className="flex items-center gap-1 ml-auto">
            <Link to="/web/notifications" className={`h-11 w-11 grid place-items-center rounded-xl relative ${active==="notifications"?"bg-brand-soft text-brand":"hover:bg-[oklch(0.96_0.005_130)]"}`}>
              <Bell size={19}/>
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-accent"/>
            </Link>
            <Link to="/web/wishlist" className={`h-11 w-11 grid place-items-center rounded-xl ${active==="wishlist"?"bg-brand-soft text-brand":"hover:bg-[oklch(0.96_0.005_130)]"}`}>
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

        <div className="border-t border-border bg-white">
          <div className="max-w-[1280px] mx-auto px-6 h-12 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {navItems.map((c, i) => (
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

      {children}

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

export function PageHeader({ icon, title, subtitle, action }: { icon?: React.ReactNode; title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-4">
        {icon && <span className="h-14 w-14 grid place-items-center rounded-2xl bg-brand-soft text-brand">{icon}</span>}
        <div>
          <h1 className="text-[28px] font-extrabold tracking-tight leading-tight">{title}</h1>
          {subtitle && <p className="text-[13px] text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
