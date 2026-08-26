import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  HelpCircle,
  Globe,
  Share2,
  Search,
  ShoppingCart,
  Gift,
  ShieldCheck,
  Truck,
  Zap,
  Sparkles,
  Award,
  CreditCard,
  Coins,
  Store,
  Shirt,
  Smartphone,
  Camera,
  Baby,
  Home as HomeIcon,
  Drill,
  ShoppingBasket,
  Blocks,
  ShoppingBag,
  Glasses,
  HeartPulse,
  Sparkle,
  Laptop,
  Dumbbell,
  Watch,
  Briefcase,
  Footprints,
  Bike,
  ChevronRight,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  SlidersHorizontal,
  Star,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

const promos = [
  { icon: Gift, label: "Refer For Rewards", tag: "REFER NOW", tagColor: "bg-yellow-400 text-red-700" },
  { icon: ShieldCheck, label: "Siguradong Mura", tag: null },
  { icon: Truck, label: "Fulfilled by Shopee", tag: null },
  { icon: Zap, label: "Flash Deals", tag: "FLASH\nDEALS", tagColor: null, special: "flash" },
  { icon: Truck, label: "Free Shipping & Vouchers", tag: "FREE", tagColor: "bg-green-500 text-white" },
  { icon: Sparkles, label: "Shopee Beauty", tag: "UPSIZED", tagColor: "bg-yellow-400 text-red-700" },
  { icon: Award, label: "Shopee Loyalty", tag: null },
  { icon: CreditCard, label: "Partner Promos", tag: null },
  { icon: Coins, label: "Coins Rewards", tag: null },
  { icon: Store, label: "Shopee Supermarket", tag: null },
];

const categories = [
  { icon: Shirt, label: "Men's Apparel" },
  { icon: Smartphone, label: "Mobiles & Gadgets" },
  { icon: Camera, label: "Mobiles Accessories" },
  { icon: HomeIcon, label: "Home Entertainment" },
  { icon: Baby, label: "Babies & Kids" },
  { icon: Drill, label: "Home & Living" },
  { icon: ShoppingBasket, label: "Groceries" },
  { icon: Blocks, label: "Toys, Games & Collectibles" },
  { icon: ShoppingBag, label: "Women's Bags" },
  { icon: Glasses, label: "Women Accessories" },
  { icon: Shirt, label: "Women's Apparel" },
  { icon: HeartPulse, label: "Health & Fragrances" },
  { icon: Sparkle, label: "Makeup & Personal Care" },
  { icon: HomeIcon, label: "Home Appliances" },
  { icon: Laptop, label: "Laptops & Computers" },
  { icon: Camera, label: "Cameras" },
  { icon: Dumbbell, label: "Sports & Travel" },
  { icon: Watch, label: "Men's Bags & Accessories" },
  { icon: Footprints, label: "Men's Shoes" },
  { icon: Briefcase, label: "Motors" },
];

function TopBar() {
  return (
    <div className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white text-xs">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 h-8">
        <div className="flex items-center gap-4">
          <a href="#" className="hover:opacity-80">Seller Centre</a>
          <span className="opacity-40">|</span>
          <a href="#" className="hover:opacity-80">Start Selling</a>
          <span className="opacity-40">|</span>
          <a href="#" className="hover:opacity-80">Download</a>
          <span className="opacity-40">|</span>
          <span className="flex items-center gap-2">
            Follow us on
            <Share2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <Camera className="w-3.5 h-3.5" strokeWidth={1.5} />
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Bell className="w-3.5 h-3.5" strokeWidth={1.5} />
            Notifications
          </span>
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
            Help
          </span>
          <span className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
            English
            <ChevronRight className="w-3 h-3 rotate-90" strokeWidth={1.5} />
          </span>
          <span className="opacity-40">|</span>
          <a href="#" className="hover:opacity-80">Sign Up</a>
          <span className="opacity-40">|</span>
          <a href="#" className="hover:opacity-80">Login</a>
        </div>
      </div>
    </div>
  );
}

function SearchHeader() {
  const trending = [
    "Baggy Pants",
    "Butane Gas Stove Portable Set",
    "Neon Strip Lights",
    "Dual Lens CCTV Camera",
    "Official Store",
    "Jersey Basketball Customize Name And Number",
  ];
  return (
    <div className="w-full bg-gradient-to-r from-orange-500 to-red-500">
      <div className="max-w-[1200px] mx-auto px-4 pt-4 pb-2">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-9 h-9 rounded-md bg-white/15 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" strokeWidth={1.75} />
            </div>
            <span className="text-white text-2xl font-semibold tracking-tight">Shoppee</span>
          </div>

          <div className="flex-1">
            <div className="flex items-center bg-white rounded-sm h-9 px-1">
              <input
                type="text"
                placeholder="Sign up and get 100% off on your first order"
                className="flex-1 h-full px-3 text-sm text-gray-700 placeholder:text-gray-400 outline-none bg-transparent"
              />
              <button className="h-7 w-10 rounded-sm bg-orange-600 hover:bg-orange-700 flex items-center justify-center transition-colors">
                <Search className="w-4 h-4 text-white" strokeWidth={2} />
              </button>
            </div>
          </div>

          <button className="shrink-0 text-white/95 hover:text-white">
            <ShoppingCart className="w-7 h-7" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-center gap-4 mt-2 text-[11px] text-white/90 overflow-x-auto">
          {trending.map((t) => (
            <a key={t} href="#" className="hover:text-white whitespace-nowrap">
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function PromoStrip() {
  return (
    <div className="w-full bg-white border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-4 py-4">
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {promos.map(({ icon: Icon, label, tag, tagColor }) => (
            <div key={label} className="flex flex-col items-center text-center gap-1.5 relative px-1">
              <div className="relative">
                <div
                  className={`w-11 h-11 rounded-md flex items-center justify-center ${
                    label === "Flash Deals" ? "bg-orange-50" : "bg-red-50"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${label === "Flash Deals" ? "text-orange-500" : "text-red-500"}`}
                    strokeWidth={1.75}
                  />
                </div>
                {tag && (
                  <span
                    className={`absolute -top-2 -right-2 text-[8px] leading-tight font-bold px-1 py-0.5 rounded-sm whitespace-pre ${
                      tagColor || "bg-orange-500 text-white"
                    }`}
                  >
                    {tag}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-gray-600 leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoriesPanel() {
  return (
    <div className="w-full bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="bg-white rounded-md shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-xs font-semibold text-gray-500 tracking-wide">CATEGORIES</h2>
          </div>
          <div className="relative px-5 py-5">
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-y-6 gap-x-2">
              {categories.map(({ icon: Icon, label }, i) => (
                <a
                  key={`${label}-${i}`}
                  href="#"
                  className="flex flex-col items-center text-center gap-2 group"
                >
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                    <Icon className="w-6 h-6 text-gray-500 group-hover:text-orange-500" strokeWidth={1.5} />
                  </div>
                  <span className="text-[11px] text-gray-600 leading-tight group-hover:text-orange-500">
                    {label}
                  </span>
                </a>
              ))}
            </div>
            <button className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center hover:bg-gray-50">
              <ChevronRight className="w-4 h-4 text-gray-400" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const products = [
  { id: 1, name: "Everyday linen shirt", category: "Fashion", price: 24.90, oldPrice: 36, rating: 4.9, sold: 1200, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Cloud soft sneakers", category: "Fashion", price: 48, oldPrice: 64, rating: 4.8, sold: 856, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Ceramic pour-over set", category: "Home", price: 32.50, oldPrice: 45, rating: 4.9, sold: 642, image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Minimal desk lamp", category: "Home", price: 29.90, oldPrice: 39, rating: 4.7, sold: 418, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Daily carry tote", category: "Bags", price: 19.75, oldPrice: 28, rating: 4.8, sold: 2100, image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Hydrating face serum", category: "Beauty", price: 16.40, oldPrice: 22, rating: 4.9, sold: 3100, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Wireless studio buds", category: "Tech", price: 39.90, oldPrice: 59, rating: 4.6, sold: 930, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Soft knit throw", category: "Home", price: 26.80, oldPrice: 34, rating: 4.8, sold: 514, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80" },
  { id: 9, name: "New arrival: ribbed cardigan", category: "Fashion", price: 41.50, oldPrice: 55, rating: 5, sold: 48, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80" },
  { id: 10, name: "New arrival: glass carafe", category: "Home", price: 27.90, oldPrice: 35, rating: 4.9, sold: 32, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80" },
];
const shopCategories = ["All items", "Fashion", "Home", "Bags", "Beauty", "Tech"];
const money = (value) => `$${value.toFixed(2)}`;

function StoreHeader({ cartCount, onCart, onAuth, search, setSearch }) {
  return <><div className="bg-[#1f2926] px-5 py-2 text-center text-[11px] tracking-[0.18em] text-[#e7eee7]">FREE DELIVERY ON ORDERS OVER $50 <span className="mx-2 text-[#8ea096]">·</span> NEW SEASON, NEW FINDS</div><header className="sticky top-0 z-30 border-b border-[#e9e4dc] bg-[#fbfaf7]/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-4"><button className="md:hidden" aria-label="Open menu"><Menu size={21} /></button><a href="#top" className="flex items-center gap-2 text-xl font-semibold tracking-[-0.04em] text-[#1f2926]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d96c42] text-white"><ShoppingBag size={16} /></span>Shoppee</a><nav className="hidden items-center gap-6 text-sm text-[#59615b] md:flex"><a href="#shop" className="font-medium text-[#1f2926]">Shop</a><a href="#shop">New arrivals</a><a href="#shop">Best sellers</a><a href="#shop">Offers</a></nav><div className="relative ml-auto flex max-w-xs flex-1 items-center"><Search className="absolute left-3 text-[#89908a]" size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" className="h-10 w-full rounded-full border border-[#e3ded5] bg-white pl-9 pr-4 text-sm outline-none focus:border-[#d96c42]" /></div><button onClick={() => onAuth("login")} className="hidden items-center gap-2 text-sm font-medium text-[#37443d] sm:flex"><UserRound size={18} /> Sign in</button><button onClick={onCart} className="relative rounded-full p-2 hover:bg-[#f0ece5]" aria-label="Open cart"><ShoppingCart size={20} />{cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d96c42] px-1 text-[10px] font-bold text-white">{cartCount}</span>}</button></div></header></>;
}

function ProductCard({ product, quantity, onAdd }) {
  return <article className="group overflow-hidden rounded-2xl border border-[#eae5dc] bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(54,47,38,0.09)]"><div className="relative aspect-[4/4.2] overflow-hidden bg-[#f0ece6]"><img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><button className="absolute right-3 top-3 rounded-full bg-white/85 p-2 text-[#59615b] hover:text-[#d96c42]" aria-label={`Save ${product.name}`}><Heart size={17} /></button><span className="absolute bottom-3 left-3 rounded-full bg-[#f8e2d8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#a84d2d]">{product.category}</span></div><div className="p-4"><div className="mb-1 flex items-center gap-1 text-xs text-[#b07927]"><Star size={13} fill="currentColor" /> {product.rating} <span className="text-[#a0a39c]">({product.sold.toLocaleString()} sold)</span></div><h3 className="truncate font-medium text-[#27312c]">{product.name}</h3><div className="mt-3 flex items-end justify-between gap-2"><div><span className="text-lg font-semibold text-[#d05f37]">{money(product.price)}</span><span className="ml-2 text-xs text-[#a0a39c] line-through">{money(product.oldPrice)}</span></div><button onClick={() => onAdd(product)} className="flex h-9 items-center gap-1 rounded-full bg-[#1f2926] px-3 text-xs font-semibold text-white hover:bg-[#d96c42]"><Plus size={15} /> Add{quantity ? <span className="ml-1 rounded-full bg-white/20 px-1.5">{quantity}</span> : null}</button></div></div></article>;
}

function CartDrawer({ cart, onClose, onChange, onCheckout }) {
  const entries = Object.values(cart);
  const subtotal = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <div className="fixed inset-0 z-50 bg-[#1f2926]/35" onClick={onClose}><aside onClick={(event) => event.stopPropagation()} className="ml-auto flex h-full w-full max-w-md flex-col bg-[#fbfaf7] shadow-2xl"><div className="flex items-center justify-between border-b border-[#e9e4dc] px-6 py-5"><div><h2 className="text-xl font-semibold text-[#1f2926]">Your bag</h2><p className="text-xs text-[#858b84]">{entries.length} {entries.length === 1 ? "item" : "items"}</p></div><button onClick={onClose} aria-label="Close cart"><X size={21} /></button></div><div className="flex-1 overflow-y-auto px-6 py-4">{entries.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center text-[#707870]"><ShoppingBag size={38} strokeWidth={1.2} /><p className="mt-3 font-medium">Your bag is waiting</p><p className="mt-1 text-sm">Add something you love from the shop.</p></div> : entries.map((item) => <div key={item.id} className="flex gap-3 border-b border-[#ece7df] py-4"><img src={item.image} alt="" className="h-20 w-20 rounded-xl object-cover" /><div className="min-w-0 flex-1"><p className="truncate font-medium text-[#27312c]">{item.name}</p><p className="mt-1 text-sm text-[#d05f37]">{money(item.price)}</p><div className="mt-2 flex items-center gap-3"><div className="flex items-center rounded-full border border-[#ddd7cd]"><button onClick={() => onChange(item, -1)} className="p-1.5" aria-label="Decrease quantity"><Minus size={13} /></button><span className="w-6 text-center text-xs">{item.quantity}</span><button onClick={() => onChange(item, 1)} className="p-1.5" aria-label="Increase quantity"><Plus size={13} /></button></div><button onClick={() => onChange(item, -item.quantity)} className="text-[#9a9f99] hover:text-[#d05f37]" aria-label="Remove item"><Trash2 size={14} /></button></div></div></div>)}</div><div className="border-t border-[#e9e4dc] px-6 py-5"><div className="mb-4 flex justify-between text-sm"><span className="text-[#6f776f]">Subtotal</span><strong className="text-lg text-[#1f2926]">{money(subtotal)}</strong></div><button disabled={!entries.length} onClick={onCheckout} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d96c42] py-3 text-sm font-semibold text-white hover:bg-[#bd5632] disabled:opacity-40">Checkout <ArrowRight size={16} /></button></div></aside></div>;
}

function AuthModal({ mode, setMode, onClose }) {
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1f2926]/45 p-5" onClick={onClose}><div onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-3xl bg-[#fbfaf7] p-7 shadow-2xl"><div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d96c42]">Welcome to Shoppee</p><h2 className="mt-2 text-2xl font-semibold text-[#1f2926]">{mode === "login" ? "Good to see you" : "Create your account"}</h2></div><button onClick={onClose} aria-label="Close dialog"><X size={20} /></button></div><div className="mb-5 flex rounded-full bg-[#eee9e1] p-1 text-sm"><button onClick={() => setMode("login")} className={`flex-1 rounded-full py-2 ${mode === "login" ? "bg-white font-semibold shadow-sm" : "text-[#7d857d]"}`}>Sign in</button><button onClick={() => setMode("signup")} className={`flex-1 rounded-full py-2 ${mode === "signup" ? "bg-white font-semibold shadow-sm" : "text-[#7d857d]"}`}>Sign up</button></div><label className="mb-4 block text-sm font-medium text-[#37443d]">Email address<input type="email" placeholder="you@example.com" className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" /></label><label className="mb-5 block text-sm font-medium text-[#37443d]">Password<input type="password" placeholder="••••••••" className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" /></label><button onClick={onClose} className="w-full rounded-full bg-[#1f2926] py-3 text-sm font-semibold text-white hover:bg-[#d96c42]">{mode === "login" ? "Sign in" : "Create account"}</button></div></div>;
}

function CheckoutModal({ total, onClose, onComplete }) {
  return <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#1f2926]/45 p-5" onClick={onClose}><div onClick={(event) => event.stopPropagation()} className="my-auto w-full max-w-lg rounded-3xl bg-[#fbfaf7] p-7 shadow-2xl"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d96c42]">Secure checkout</p><h2 className="mt-2 text-2xl font-semibold text-[#1f2926]">Delivery details</h2></div><button onClick={onClose} aria-label="Close checkout"><X size={20} /></button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-[#37443d] sm:col-span-2">Full name<input className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" placeholder="Alex Morgan" /></label><label className="text-sm font-medium text-[#37443d] sm:col-span-2">Address<input className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" placeholder="Street and apartment" /></label><label className="text-sm font-medium text-[#37443d]">City<input className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" placeholder="Manila" /></label><label className="text-sm font-medium text-[#37443d]">Postal code<input className="mt-2 h-11 w-full rounded-xl border border-[#ddd7cd] bg-white px-4 outline-none focus:border-[#d96c42]" placeholder="1000" /></label></div><div className="mt-5 flex items-center gap-3 rounded-xl bg-[#f0eee8] p-3 text-sm text-[#59615b]"><CreditCard size={18} /> Card ending in <strong>4242</strong><Check className="ml-auto text-[#4b8157]" size={16} /></div><div className="mt-6 flex items-center justify-between border-t border-[#e9e4dc] pt-5"><span className="text-sm text-[#737b74]">Total</span><strong className="text-xl text-[#1f2926]">{money(total)}</strong></div><button onClick={onComplete} className="mt-4 w-full rounded-full bg-[#d96c42] py-3 text-sm font-semibold text-white hover:bg-[#bd5632]">Place order</button></div></div>;
}

export default function ShoppeeHomepage() {
  const [category, setCategory] = useState("All items");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(65);
  const [sort, setSort] = useState("Featured");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [auth, setAuth] = useState(null);
  const [checkout, setCheckout] = useState(false);
  useEffect(() => {
    const browse = document.querySelector("main#shop aside");
    const categoryButtons = browse ? [...browse.querySelectorAll("button")] : [];
    const categoryContainer = browse?.querySelector("div:nth-child(2)");
    let categorySelect;
    if (categoryContainer) {
      categoryContainer.classList.add("category-dropdown-source");
      categorySelect = document.createElement("select");
      categorySelect.className = "category-dropdown";
      categorySelect.setAttribute("aria-label", "Filter by category");
      shopCategories.forEach((item) => {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        categorySelect.appendChild(option);
      });
      categorySelect.value = category;
      categorySelect.addEventListener("change", (event) => setCategory(event.target.value));
      categoryContainer.appendChild(categorySelect);
    }
    const handleDragStart = (event) => event.dataTransfer?.setData("text/category", event.currentTarget.textContent);
    const handleDragOver = (event) => event.preventDefault();
    const handleDrop = (event) => {
      event.preventDefault();
      const droppedCategory = event.dataTransfer?.getData("text/category");
      if (shopCategories.includes(droppedCategory)) setCategory(droppedCategory);
    };
    categoryButtons.forEach((button) => {
      button.draggable = true;
      button.addEventListener("dragstart", handleDragStart);
    });
    browse?.addEventListener("dragover", handleDragOver);
    browse?.addEventListener("drop", handleDrop);
    const navLinks = [...document.querySelectorAll("header nav a")];
    const handleNavigation = (event) => {
      const label = event.currentTarget.textContent;
      navLinks.forEach((link) => link.classList.remove("nav-active"));
      event.currentTarget.classList.add("nav-active");
      if (label === "New arrivals") { setCatalogView("new"); setSearch(""); setMaxPrice(65); }
      if (label === "Best sellers") { setCatalogView("best"); setSearch(""); setMaxPrice(65); }
      if (label === "Offers") { setCatalogView("offers"); setSearch(""); setMaxPrice(65); }
      if (label === "Shop") { setCatalogView("all"); setSearch(""); setMaxPrice(65); }
      document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
    };
    navLinks.find((link) => link.textContent === "Shop")?.classList.add("nav-active");
    navLinks.forEach((link) => link.addEventListener("click", handleNavigation));
    return () => {
      categoryButtons.forEach((button) => button.removeEventListener("dragstart", handleDragStart));
      categorySelect?.remove();
      categoryContainer?.classList.remove("category-dropdown-source");
      browse?.removeEventListener("dragover", handleDragOver);
      browse?.removeEventListener("drop", handleDrop);
      navLinks.forEach((link) => link.removeEventListener("click", handleNavigation));
    };
  }, []);
  const [catalogView, setCatalogView] = useState("all");
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesView = catalogView === "new" ? product.name.toLowerCase().includes("new arrival") : catalogView === "best" ? product.sold >= 1000 : catalogView === "offers" ? product.oldPrice - product.price >= 10 : true;
    return matchesView && (category === "All items" || product.category === category) && product.price <= maxPrice && product.name.toLowerCase().includes(search.toLowerCase());
  }).sort((a, b) => sort === "Price: low to high" ? a.price - b.price : sort === "Price: high to low" ? b.price - a.price : b.rating - a.rating), [catalogView, category, maxPrice, search, sort]);
  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
  const addToCart = (product) => setCart((current) => ({ ...current, [product.id]: { ...product, quantity: (current[product.id]?.quantity || 0) + 1 } }));
  const changeQuantity = (product, amount) => setCart((current) => { const next = { ...current }; const quantity = (next[product.id]?.quantity || 0) + amount; if (quantity <= 0) delete next[product.id]; else next[product.id] = { ...next[product.id], quantity }; return next; });

  return <div id="top" className="min-h-screen bg-[#f7f5f0] text-[#27312c]"><StoreHeader cartCount={cartCount} onCart={() => setCartOpen(true)} onAuth={setAuth} search={search} setSearch={setSearch} /><main id="shop" className="mx-auto max-w-7xl px-5 pb-16 pt-10"><section className="grid items-end gap-6 border-b border-[#e2ddd4] pb-10 md:grid-cols-[1fr_auto]"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d96c42]">Curated everyday goods</p><h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-[#1f2926] sm:text-6xl">Good things, <em className="font-serif font-normal text-[#d96c42]">simply</em> found.</h1><p className="mt-5 max-w-md text-sm leading-6 text-[#737b74]">Thoughtful pieces for your home, wardrobe, and daily rituals. Easy to love, even easier to order.</p></div><div className="flex items-center gap-3 text-sm text-[#59615b]"><Truck size={18} className="text-[#d96c42]" /> Free delivery over $50</div></section><div className="mt-10 flex flex-col gap-8 lg:flex-row"><aside className="w-full shrink-0 lg:w-52"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold uppercase tracking-wider text-[#1f2926]">Browse</h2><SlidersHorizontal size={17} className="text-[#a0a39c]" /></div><div className="mt-4 flex gap-2 overflow-x-auto lg:block">{shopCategories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`block whitespace-nowrap rounded-full px-3 py-2 text-left text-sm lg:mb-1 lg:w-full ${category === item ? "bg-[#1f2926] font-medium text-white" : "text-[#737b74] hover:bg-[#ebe7df]"}`}>{item}</button>)}</div><div className="mt-8 hidden border-t border-[#e2ddd4] pt-6 lg:block"><div className="flex justify-between text-sm font-medium"><span>Price range</span><span className="text-[#d96c42]">$0–{maxPrice}</span></div><input type="range" min="20" max="65" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-5 w-full accent-[#d96c42]" /><div className="mt-1 flex justify-between text-xs text-[#a0a39c]"><span>$20</span><span>$65</span></div></div></aside><section className="min-w-0 flex-1"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-semibold tracking-[-0.03em] text-[#1f2926]">{category}</h2><p className="mt-1 text-sm text-[#89908a]">{filteredProducts.length} pieces to explore</p></div><label className="flex items-center gap-2 text-sm text-[#737b74]">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-full border border-[#ddd7cd] bg-white px-3 py-2 text-sm text-[#27312c] outline-none"><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select><ChevronDown size={14} className="-ml-7 mr-2 pointer-events-none" /></label></div>{filteredProducts.length ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} quantity={cart[product.id]?.quantity} onAdd={addToCart} />)}</div> : <div className="rounded-2xl border border-dashed border-[#d7d1c7] py-20 text-center"><Search className="mx-auto text-[#b3b6af]" /><p className="mt-3 font-medium">No pieces found</p><p className="mt-1 text-sm text-[#89908a]">Try a different search or category.</p></div>}</section></div></main><footer className="border-t border-[#e2ddd4] bg-[#eeeae2] px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#737b74] sm:flex-row"><span className="font-semibold text-[#1f2926]">Shoppee</span><span>Made for the things you use every day.</span><span className="flex gap-4"><a href="#shop">Shipping</a><a href="#shop">Returns</a><a href="#shop">Support</a></span></div></footer>{cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onChange={changeQuantity} onCheckout={() => { setCartOpen(false); setCheckout(true); }} />}{auth && <AuthModal mode={auth} setMode={setAuth} onClose={() => setAuth(null)} />}{checkout && <CheckoutModal total={cartTotal} onClose={() => setCheckout(false)} onComplete={() => { setCart({}); setCheckout(false); }} />}</div>;
}
