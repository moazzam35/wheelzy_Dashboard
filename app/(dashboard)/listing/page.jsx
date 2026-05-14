"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Plus, Search, X, Check, Upload, Star,
  Trash2, Edit3, Eye, MessageSquare, ChevronDown, Car, Fuel,
  Settings, MapPin, Phone, User, DollarSign, Hash, Palette,
  Gauge, ArrowUpDown, LayoutGrid, List, ChevronRight,
  AlertTriangle, TrendingUp, Package, CheckCircle2,
  ArrowUpRight, Image as ImageIcon, Loader2, Bell,
  Zap, Clock, RefreshCw, MoreVertical, Filter,
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────
const __REMOVED_T = {
  bg:         "#080808",
  surface:    "#111014",
  card:       "#141318",
  cardHi:     "#1A1820",
  border:     "rgba(255,255,255,0.06)",
  borderHi:   "rgba(255,255,255,0.12)",
  borderGold: "rgba(212,168,83,0.4)",
  white:      "#F5F0E8",
  hi:         "#D8D0BF",
  mid:        "#6B6560",
  dim:        "#2E2B28",
  gold:       "#C9A84C",
  goldBright: "#E2C06A",
  goldLo:     "#2A1F08",
  goldGlow:   "rgba(201,168,76,0.18)",
  red:        "#C0392B",
  redLo:      "rgba(192,57,43,0.1)",
  emerald:    "#2ECC71",
  emerLo:     "#0D2E1A",
  violet:     "#8B6FD4",
  violetLo:   "#1A1028",
  shadow:     "0 4px 24px rgba(0,0,0,0.6)",
  shadowLg:   "0 16px 48px rgba(0,0,0,0.85)",
};

const EASE = [0.16, 1, 0.3, 1];
const SPRING = { type: "spring", stiffness: 320, damping: 30 };

// ─── SEED DATA with real image paths ─────────────────────────
const SEED_LISTINGS = [
  {
    id:"1", vehicleName:"Lamborghini Urus Performante", brand:"Lamborghini", model:"Urus", year:"2024",
    price:"289000", mileage:"1,200", fuelType:"Petrol", transmission:"Automatic",
    exteriorColor:"Grigio Telesto", interiorColor:"Black Alcantara", vin:"ZPBUA1ZL8MLA01234",
    description:"Pristine condition, full dealer service history. Carbon ceramic brakes, full Ad Personam spec.",
    status:"active", featured:true, location:"Los Angeles, CA", sellerName:"James Forsythe",
    contactNumber:"+1 (310) 555-0192", views:4821, inquiries:34, createdAt:Date.now()-86400000*2,
    images:[
      { id:"i1a", url:"/img/Lamborghini-Urus-2.jfif", name:"Urus 1" },
      { id:"i1c", url:"/img/Lamborghini-Urus-4.jfif", name:"Urus 3" },
      { id:"i1b", url:"/img/Lamborghini-Urus-3.jfif", name:"Urus 2" },
    ],
  },
  {
    id:"2", vehicleName:"Ferrari SF90 Stradale", brand:"Ferrari", model:"SF90 Stradale", year:"2023",
    price:"498000", mileage:"800", fuelType:"Hybrid", transmission:"Automatic",
    exteriorColor:"Rosso Corsa", interiorColor:"Cream Leather", vin:"ZFF90SLA4M0261843",
    description:"Factory Assetto Fiorano package. Extremely rare with full carbon fibre.",
    status:"active", featured:true, location:"Beverly Hills, CA", sellerName:"Michael Sterling",
    contactNumber:"+1 (310) 555-0147", views:3204, inquiries:22, createdAt:Date.now()-86400000*4,
    images:[
      { id:"i2a", url:"/img/Ferrari.jfif", name:"Ferrari 1" },
      { id:"i2b", url:"/img/ferreri-1.jfif", name:"Ferrari 2" },
      { id:"i2c", url:"/img/ferreri-2.jfif", name:"Ferrari 3" },
    ],
  },
  {
    id:"3", vehicleName:"Porsche 911 GT3 RS", brand:"Porsche", model:"911 GT3 RS", year:"2024",
    price:"224000", mileage:"500", fuelType:"Petrol", transmission:"PDK",
    exteriorColor:"Shark Blue", interiorColor:"Black/Blue", vin:"WP0CF2A99RS273941",
    description:"Weissach package, Pyro Silver magnesium wheels. Collector grade.",
    status:"active", featured:false, location:"Scottsdale, AZ", sellerName:"Robert Hayes",
    contactNumber:"+1 (602) 555-0183", views:2891, inquiries:19, createdAt:Date.now()-86400000*5,
    images:[
      { id:"i3a", url:"/img/porsche-911.jfif", name:"Porsche 911" },
      { id:"i3b", url:"/img/porsche-1.jfif",  name:"Porsche 2" },
      { id:"i3c", url:"/img/porsche-2.jfif",  name:"Porsche 3" },
    ],
  },
  {
    id:"4", vehicleName:"Rolls-Royce Ghost EWB", brand:"Rolls-Royce", model:"Ghost", year:"2023",
    price:"374000", mileage:"3,100", fuelType:"Petrol", transmission:"Automatic",
    exteriorColor:"Andalucian White", interiorColor:"Navy Blue", vin:"SCA664S57PUX82374",
    description:"Extended wheelbase. Starlight headliner, bespoke commission.",
    status:"sold", featured:false, location:"Miami, FL", sellerName:"Emily Watson",
    contactNumber:"+1 (305) 555-0162", views:1893, inquiries:12, createdAt:Date.now()-86400000*18,
    images:[
      { id:"i4a", url:"/img/rolls-royce.jfif",   name:"Rolls 1" },
      { id:"i4b", url:"/img/rolls-royce-1.jfif", name:"Rolls 2" },
      { id:"i4c", url:"/img/rolls-royce-2.jfif", name:"Rolls 3" },
    ],
  },
  {
    id:"5", vehicleName:"McLaren 720S Spider", brand:"McLaren", model:"720S Spider", year:"2023",
    price:"341000", mileage:"2,400", fuelType:"Petrol", transmission:"DCT",
    exteriorColor:"Papaya Spark", interiorColor:"Tan Leather", vin:"SBM14DCA8NW003821",
    description:"MSO exterior pack, carbon fibre sill covers, Bowers & Wilkins audio.",
    status:"active", featured:false, location:"Dallas, TX", sellerName:"Carson Webb",
    contactNumber:"+1 (214) 555-0244", views:2100, inquiries:14, createdAt:Date.now()-86400000*6,
    images:[
      { id:"i5a", url:"/img/meclaran-1.jfif", name:"McLaren 1" },
    ],
  },
  {
    id:"6", vehicleName:"Bentley Continental GT Speed", brand:"Bentley", model:"Continental GT", year:"2024",
    price:"312000", mileage:"1,050", fuelType:"Petrol", transmission:"DCT",
    exteriorColor:"Cricket Ball Red", interiorColor:"Beluga/Portland", vin:"SCBCE2ZA6NC089341",
    description:"Blackline spec, rotating display, Naim for Bentley 1500W audio.",
    status:"active", featured:false, location:"New York, NY", sellerName:"Adrian Cole",
    contactNumber:"+1 (212) 555-0191", views:1780, inquiries:9, createdAt:Date.now()-86400000*7,
    images:[
      { id:"i6a", url:"/img/bentaly-1.jfif",  name:"Bentley 1" },
      { id:"i6b", url:"/img/bentlay-2.jfif",  name:"Bentley 2" },
    ],
  },
 {
  id:"7",
  vehicleName:"BMW M4 Competition",
  brand:"BMW",
  model:"M4 Competition",
  year:"2024",
  price:"98500",
  mileage:"1200",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Brooklyn Grey",
  interiorColor:"Black Merino Leather",
  vin:"WBS33AZ08RCP78412",
  description:"High-performance coupe with twin-turbo inline-6 engine, xDrive AWD, carbon fiber trim, and aggressive M styling.",
  status:"active",
  featured:true,
  location:"Miami, FL",
  sellerName:"Ethan Carter",
  contactNumber:"+1 (305) 555-0149",
  views:4120,
  inquiries:34,
  createdAt:Date.now()-86400000*2,
  images: [
    { id:"i8b", url:"/img/bmw-m4.jfif", name:"BMW M4 Side" },
    { id:"i8a", url:"/img/bmw-m4-1.jfif", name:"BMW M4 Front" },
  { id:"i8c", url:"/img/bmw-m3.jfif", name:"BMW Interior" },
]
},
  {
    id:"8", vehicleName:"Ferrari 296 GTB", brand:"Ferrari", model:"296 GTB", year:"2023",
    price:"322000", mileage:"900", fuelType:"Hybrid", transmission:"DCT",
    exteriorColor:"Giallo Modena", interiorColor:"Nero DS", vin:"ZFF97CLA4P0273281",
    description:"Assetto Fiorano pack, full carbon exterior, Michelin Cup 2R tyres.",
    status:"active", featured:false, location:"San Francisco, CA", sellerName:"Nathan Pierce",
    contactNumber:"+1 (415) 555-0290", views:2440, inquiries:17, createdAt:Date.now()-86400000*3,
    images:[
      { id:"i8a", url:"/img/ferreri-2.jfif", name:"Ferrari 296 1" },
      { id:"i8b", url:"/img/ferreri-1.jfif", name:"Ferrari 296 2" },
    ],
  },
  {
    id:"9", vehicleName:"Porsche Cayenne Turbo GT", brand:"Porsche", model:"Cayenne", year:"2024",
    price:"197000", mileage:"4,200", fuelType:"Petrol", transmission:"PDK",
    exteriorColor:"Carrara White Metallic", interiorColor:"Black/Chalk Two-Tone", vin:"WP1AG2AY4PDA20193",
    description:"Full factory ceramic brakes, SportDesign package, panoramic roof.",
    status:"active", featured:false, location:"Austin, TX", sellerName:"Megan Torres",
    contactNumber:"+1 (512) 555-0134", views:1650, inquiries:11, createdAt:Date.now()-86400000*9,
    images:[
      { id:"i9a", url:"/img/porsche-1.jfif", name:"Cayenne 1" },
      { id:"i9b", url:"/img/porsche-2.jfif", name:"Cayenne 2" },
    ],
  },
  {
    id:"10", vehicleName:"Lamborghini Huracán Tecnica", brand:"Lamborghini", model:"Huracán", year:"2023",
    price:"267000", mileage:"1,800", fuelType:"Petrol", transmission:"PDK",
    exteriorColor:"Arancio Borealis", interiorColor:"Nero Ade", vin:"ZHWUC4ZF8PLA03294",
    description:"Magneto-rheological suspension, carbon ceramic brakes, Sensonum sound.",
    status:"active", featured:false, location:"Miami, FL", sellerName:"Raphael Vega",
    contactNumber:"+1 (305) 555-0229", views:2980, inquiries:21, createdAt:Date.now()-86400000*8,
    images:[
      { id:"i10a", url:"/img/lamborghini-huracan.jfif", name:"Huracan 1" },
      { id:"i10b", url:"/img/lamborgini-1.jfif",        name:"Huracan 2" },
      { id:"i10c", url:"/img/lamborgini-2.jfif",        name:"Huracan 3" },
      { id:"i10d", url:"/img/lamborgini-sian.jfif",     name:"Lamborghini Sian" },
    ],
  },
  {
    id:"11", vehicleName:"Mercedes-AMG ONE", brand:"Mercedes-Benz", model:"AMG ONE", year:"2023",
    price:"2750000", mileage:"100", fuelType:"Hybrid", transmission:"Automatic",
    exteriorColor:"Silver Magno", interiorColor:"Black Carbon", vin:"WDD2910251A000041",
    description:"Formula 1 derived 1.6L V6 Hybrid. One of 275 worldwide.",
    status:"pending", featured:true, location:"Monterey, CA", sellerName:"Klaus Hartmann",
    contactNumber:"+1 (831) 555-0311", views:9200, inquiries:61, createdAt:Date.now()-86400000*1,
    images:[
      { id:"i11a", url:"/img/mercdees-sclass.jfif", name:"Mercedes 1" },
      { id:"i11b", url:"/img/mercdees-1.jfif",      name:"Mercedes 2" },
      { id:"i11c", url:"/img/mercedes-2.jfif",      name:"Mercedes 3" },
    ],
  },
  {
    id:"12", vehicleName:"Bugatti Chiron Super Sport", brand:"Bugatti", model:"Chiron", year:"2022",
    price:"3600000", mileage:"850", fuelType:"Petrol", transmission:"Automatic",
    exteriorColor:"French Racing Blue", interiorColor:"Sky Blue Leather", vin:"VF9SP3V31NM795309",
    description:"8.0L W16 quad-turbo, 1600hp. Full Bugatti service history.",
    status:"active", featured:true, location:"Pebble Beach, CA", sellerName:"Elise Fontaine",
    contactNumber:"+1 (831) 555-0422", views:12100, inquiries:8, createdAt:Date.now()-86400000*20,
    images:[
      { id:"i12a", url:"/img/GT-R.jfif", name:"Supercar 1" },
    ],
  },
  {
  id:"13",
  vehicleName:"BMW M8 Competition Gran Coupe",
  brand:"BMW",
  model:"M8 Competition",
  year:"2024",
  price:"164000",
  mileage:"950",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Frozen Black Metallic",
  interiorColor:"Ivory White",
  vin:"WBSDZ0C06RCK11842",
  description:"Twin-turbo V8 luxury performance sedan with carbon roof and M carbon package.",
  status:"active",
  featured:true,
  location:"Las Vegas, NV",
  sellerName:"Daniel Brooks",
  contactNumber:"+1 (702) 555-0193",
  views:3850,
  inquiries:26,
  createdAt:Date.now()-86400000*2,
  images:[
    { id:"i13a", url:"/img/bmw-1.jfif", name:"BMW M8 Front" },
    { id:"i13b", url:"/img/bmw-2.jfif", name:"BMW M8 Side" },
    { id:"i13c", url:"/img/bmw-m4.jfif", name:"BMW Interior" },
  ],
},

{
  id:"14",
  vehicleName:"BMW X7 M60i",
  brand:"BMW",
  model:"X7",
  year:"2024",
  price:"128000",
  mileage:"1500",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Alpine White",
  interiorColor:"Coffee Merino Leather",
  vin:"5UX33EM08R9F28411",
  description:"Luxury 3-row SUV with executive seating, panoramic sky lounge and Harman Kardon audio.",
  status:"active",
  featured:false,
  location:"Houston, TX",
  sellerName:"Oliver Grant",
  contactNumber:"+1 (713) 555-0112",
  views:2140,
  inquiries:15,
  createdAt:Date.now()-86400000*5,
  images:[
    { id:"i14a", url:"/img/bmw-2.jfif", name:"BMW X7 Front" },
    { id:"i14b", url:"/img/bmw-1.jfif", name:"BMW X7 Rear" },
    { id:"i14c", url:"/img/bmw-m3.jfif", name:"BMW Cabin" },
  ],
},

{
  id:"15",
  vehicleName:"Audi RS7 Performance",
  brand:"Audi",
  model:"RS7",
  year:"2024",
  price:"142000",
  mileage:"1800",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Nardo Grey",
  interiorColor:"Black Valcona Leather",
  vin:"WUAPCBF26RN903112",
  description:"591hp twin-turbo V8 sportback with RS dynamic package and carbon optics.",
  status:"active",
  featured:true,
  location:"Seattle, WA",
  sellerName:"Sophia Miller",
  contactNumber:"+1 (206) 555-0228",
  views:3370,
  inquiries:24,
  createdAt:Date.now()-86400000*4,
  images:[
    { id:"i15a", url:"/img/Audi-1.jfif", name:"Audi RS7 Front" },
    { id:"i15b", url:"/img/audi-2.jfif", name:"Audi RS7 Side" },
    { id:"i15c", url:"/img/audi-3.jfif", name:"Audi RS7 Interior" },
  ],
},

{
  id:"16",
  vehicleName:"Mercedes-Benz G63 AMG",
  brand:"Mercedes-Benz",
  model:"G63 AMG",
  year:"2024",
  price:"248000",
  mileage:"1200",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Obsidian Black",
  interiorColor:"Red Nappa Leather",
  vin:"W1NYC7HJ7RX481102",
  description:"Luxury off-road SUV with AMG performance exhaust and night package.",
  status:"active",
  featured:true,
  location:"Atlanta, GA",
  sellerName:"Victor Hayes",
  contactNumber:"+1 (404) 555-0166",
  views:4520,
  inquiries:33,
  createdAt:Date.now()-86400000*3,
  images:[
    { id:"i16a", url:"/img/G-wagon.jfif", name:"G63 Front" },
    { id:"i16b", url:"/img/g-wagon-1.jfif", name:"G63 Side" },
    { id:"i16c", url:"/img/mercdees-1.jfif", name:"Mercedes Interior" },
  ],
},

{
  id:"17",
  vehicleName:"Range Rover SV Autobiography",
  brand:"Land Rover",
  model:"Range Rover SV",
  year:"2024",
  price:"219000",
  mileage:"2100",
  fuelType:"Petrol",
  transmission:"Automatic",
  exteriorColor:"Santorini Black",
  interiorColor:"Perlino Leather",
  vin:"SALKPBE92RA192830",
  description:"Ultra-luxury SUV with executive rear seats and SV bespoke upgrades.",
  status:"active",
  featured:false,
  location:"Denver, CO",
  sellerName:"Anthony Reed",
  contactNumber:"+1 (720) 555-0189",
  views:1980,
  inquiries:12,
  createdAt:Date.now()-86400000*6,
  images:[
    { id:"i17a", url:"/img/Range Rover.jfif", name:"Range Rover Front" },
    { id:"i17b", url:"/img/rangerover-1.jfif", name:"Range Rover Side" },
    { id:"i17c", url:"/img/rover range defender.jfif", name:"Range Rover Defender" },
  ],
},

{
  id:"18",
  vehicleName:"Tesla Model S Plaid",
  brand:"Tesla",
  model:"Model S Plaid",
  year:"2024",
  price:"119000",
  mileage:"3200",
  fuelType:"Electric",
  transmission:"Automatic",
  exteriorColor:"Pearl White",
  interiorColor:"Black Vegan Leather",
  vin:"5YJSA1E67RF412903",
  description:"1020hp tri-motor electric sedan with yoke steering and full self-driving capability.",
  status:"active",
  featured:false,
  location:"San Diego, CA",
  sellerName:"Ryan Cooper",
  contactNumber:"+1 (619) 555-0141",
  views:2870,
  inquiries:18,
  createdAt:Date.now()-86400000*7,
  images:[
    { id:"i18a", url:"/img/tesla-model-s.jfif", name:"Tesla Front" },
  ],
},
];

const BRANDS = ["Lamborghini","Ferrari","Porsche","Rolls-Royce","Bentley","McLaren","Aston Martin","Bugatti","Koenigsegg","Pagani","Mercedes-Benz","BMW","Audi","Lexus","Maserati"];
const FUEL_TYPES = ["Petrol","Diesel","Hybrid","Electric","Plug-in Hybrid"];
const TRANSMISSIONS = ["Automatic","Manual","PDK","DCT","CVT","Sequential"];
const STATUSES = ["active","pending","sold"];

// ─── UTILS ────────────────────────────────────────────────────
const fp = (p) => {
  const n = Number(String(p).replace(/,/g, ""));
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return "$" + (n / 1_000).toFixed(0) + "K";
  return "$" + n;
};

const getStatusCfg = (T) => ({
  active:  { label: "Active",  color: T.emerald,    bg: T.emerLo,   border: "rgba(46,204,113,0.25)"  },
  pending: { label: "Pending", color: T.goldBright, bg: T.goldLo,   border: "rgba(201,168,76,0.3)"   },
  sold:    { label: "Sold",    color: T.violet,     bg: T.violetLo, border: "rgba(139,111,212,0.25)" },
});

function uid() { return Math.random().toString(36).slice(2, 10); }

// ─── BADGE ────────────────────────────────────────────────────
function Badge({ status }) {
  const { T } = useTheme();
  const STATUS_CFG = getStatusCfg(T);
  const c = STATUS_CFG[status] || STATUS_CFG.active;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 9, fontWeight: 700, padding: "3px 9px", borderRadius: 4,
      background: T.bg, color: c.color, border: `1px solid ${T.border}`,
      letterSpacing: "0.12em", textTransform: "uppercase",
    }}>
      <span style={{ width: 4, height: 4, borderRadius: "50%", background: c.color }} />
      {c.label}
    </span>
  );
}

// ─── BUTTON ───────────────────────────────────────────────────
function Btn({ children, onClick, variant = "primary", size = "md", disabled, style, icon: Icon, loading }) {
  const { T } = useTheme();
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 7, fontWeight: 600, borderRadius: 8, border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s ease",
    opacity: disabled ? 0.45 : 1, letterSpacing: "0.01em",
    fontSize: size === "sm" ? 11 : size === "lg" ? 13 : 12,
    padding: size === "sm" ? "6px 12px" : size === "lg" ? "13px 22px" : "9px 16px",
  };
  const variants = {
    primary: { background: T.gold, color: "#080808" },
    ghost:   { background: "transparent", color: T.hi, border: `1px solid ${T.border}` },
    danger:  { background: T.redLo, color: T.red, border: `1px solid rgba(192,57,43,0.25)` },
    success: { background: T.emerLo, color: T.emerald, border: `1px solid rgba(46,204,113,0.25)` },
    dark:    { background: T.cardHi, color: T.hi, border: `1px solid ${T.borderHi}` },
  };
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02, filter: "brightness(1.08)" } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {loading ? <Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} /> : Icon && <Icon size={size === "sm" ? 12 : 14} />}
      {children}
    </motion.button>
  );
}

// ─── FIELD ────────────────────────────────────────────────────
function Field({ label, required, error, children, hint }) {
  const { T } = useTheme();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 10, fontWeight: 700, color: T.mid, letterSpacing: "0.1em", textTransform: "uppercase" }}>
        {label}{required && <span style={{ color: T.gold, marginLeft: 3 }}>*</span>}
      </label>
      {children}
      {hint && !error && <div style={{ fontSize: 10, color: T.dim }}>{hint}</div>}
      <AnimatePresence>
        {error && (
          <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ fontSize: 10, color: T.red, display: "flex", alignItems: "center", gap: 4 }}>
            <AlertTriangle size={10} /> {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const baseInput = (T, focus, error) => ({
  width: "100%", background: "#0D0C10",
  border: `1px solid ${error ? T.red : focus ? T.gold : T.border}`,
  borderRadius: 8, color: T.white, fontSize: 13,
  padding: "11px 14px", outline: "none",
  transition: "border-color 0.18s, box-shadow 0.18s",
  boxSizing: "border-box",
  boxShadow: focus ? `0 0 0 2px ${error ? "rgba(192,57,43,0.15)" : "rgba(201,168,76,0.15)"}` : "none",
});

function Input({ value, onChange, placeholder, type = "text", error, icon: Icon }) {
  const { T } = useTheme();
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      {Icon && <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: T.mid, pointerEvents: "none" }}><Icon size={13} /></div>}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ ...baseInput(T, focus, error), paddingLeft: Icon ? 36 : 14 }} />
    </div>
  );
}

function Select({ value, onChange, options, placeholder, error }) {
  const { T } = useTheme();
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <select value={value} onChange={e => onChange(e.target.value)}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ ...baseInput(T, focus, error), appearance: "none", paddingRight: 36, cursor: "pointer" }}>
        <option value="" style={{ background: "#0D0C10" }}>{placeholder || "Select..."}</option>
        {options.map(o => <option key={o} value={o} style={{ background: "#0D0C10" }}>{o}</option>)}
      </select>
      <ChevronDown size={13} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: T.mid, pointerEvents: "none" }} />
    </div>
  );
}

function Textarea({ value, onChange, placeholder, rows = 4, error }) {
  const { T } = useTheme();
  const [focus, setFocus] = useState(false);
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={{ ...baseInput(T, focus, error), resize: "vertical", lineHeight: 1.65 }} />
  );
}

function Toggle({ value, onChange, label, description }) {
  const { T } = useTheme();
  return (
    <div onClick={() => onChange(!value)} style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 14px", background: "#0D0C10", borderRadius: 8,
      border: `1px solid ${value ? T.borderGold : T.border}`, cursor: "pointer",
      transition: "border-color 0.18s",
    }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.hi }}>{label}</div>
        {description && <div style={{ fontSize: 11, color: T.mid, marginTop: 2 }}>{description}</div>}
      </div>
      <motion.div animate={{ background: value ? T.gold : T.dim }}
        style={{ width: 40, height: 22, borderRadius: 99, padding: "2px 3px", cursor: "pointer", flexShrink: 0 }}
        transition={{ duration: 0.18 }}>
        <motion.div animate={{ x: value ? 18 : 0 }} transition={SPRING}
          style={{ width: 16, height: 16, borderRadius: "50%", background: value ? "#080808" : T.mid }} />
      </motion.div>
    </div>
  );
}

// ─── IMAGE UPLOADER ───────────────────────────────────────────
function ImageUploader({ images, onChange }) {
  const { T } = useTheme();
  const ref = useRef();
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const promises = fileArray.map(file =>
      new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve({ id: uid(), url: e.target.result, name: file.name });
        reader.readAsDataURL(file);
      })
    );
    Promise.all(promises).then(newImages => {
      onChange([...images, ...newImages]);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const remove = (id) => onChange(images.filter(img => img.id !== id));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onClick={() => ref.current?.click()}
        style={{
          border: `2px dashed ${dragging ? T.gold : T.borderHi}`,
          borderRadius: 10, padding: "28px 16px", textAlign: "center", cursor: "pointer",
          background: dragging ? T.goldLo : "#0D0C10",
          transition: "all 0.18s ease",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: T.goldLo, border: `1px solid ${T.borderGold}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Upload size={18} color={T.gold} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.hi }}>Drop images or click to upload</div>
            <div style={{ fontSize: 11, color: T.mid, marginTop: 3 }}>PNG, JPG, WEBP — up to 10MB each</div>
          </div>
        </div>
        <input ref={ref} type="file" multiple accept="image/*" style={{ display: "none" }}
          onChange={e => handleFiles(e.target.files)} />
      </div>

      {images.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(88px,1fr))", gap: 8 }}>
          <AnimatePresence>
            {images.map((img, i) => (
              <motion.div key={img.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                style={{ position: "relative", borderRadius: 8, overflow: "hidden", aspectRatio: "1", border: `1px solid ${i === 0 ? T.borderGold : T.border}` }}>
                {i === 0 && (
                  <div style={{ position: "absolute", top: 5, left: 5, zIndex: 2, background: T.gold, color: "#080808", fontSize: 7, fontWeight: 800, padding: "2px 6px", borderRadius: 3, letterSpacing: "0.08em" }}>COVER</div>
                )}
                <img src={img.url} alt={img.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <motion.div whileHover={{ opacity: 1 }} initial={{ opacity: 0 }}
                  style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <button onClick={e => { e.stopPropagation(); remove(img.id); }}
                    style={{ background: T.red, border: "none", borderRadius: 6, width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                    <X size={13} />
                  </button>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

// ─── FORM DEFAULTS ────────────────────────────────────────────
const defaultForm = () => ({
  vehicleName: "", brand: "", model: "", year: "", price: "", mileage: "",
  fuelType: "", transmission: "", exteriorColor: "", interiorColor: "",
  vin: "", description: "", features: "", status: "active", featured: false,
  location: "", sellerName: "", contactNumber: "", images: [],
});

// ─── LISTING MODAL ────────────────────────────────────────────
function ListingModal({ open, onClose, onSave, initial }) {
  const { T } = useTheme();
  const [form, setForm] = useState(initial || defaultForm());
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (open) { setForm(initial || defaultForm()); setErrors({}); setStep(0); }
  }, [open, initial]);

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const STEPS = [
    { label: "Vehicle", icon: Car },
    { label: "Details", icon: Settings },
    { label: "Media",   icon: ImageIcon },
  ];

  const validate = () => {
    const e = {};
    if (!form.vehicleName) e.vehicleName = "Required";
    if (!form.brand)       e.brand = "Required";
    if (!form.year)        e.year = "Required";
    if (!form.price)       e.price = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) { setStep(0); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setLoading(false);
    onSave({ ...form, id: form.id || uid(), views: form.views || 0, inquiries: form.inquiries || 0, createdAt: form.createdAt || Date.now() });
    onClose();
  };

  if (!open) return null;
  const YEARS = Array.from({ length: 16 }, (_, i) => String(2025 - i));

  const stepContent = [
    <div key="s0" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Field label="Vehicle Name" required error={errors.vehicleName}>
        <Input value={form.vehicleName} onChange={v => { set("vehicleName")(v); if(v) setErrors(e=>({...e,vehicleName:null})); }} placeholder="e.g. Lamborghini Urus Performante" icon={Car} error={errors.vehicleName} />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Brand" required error={errors.brand}>
          <Select value={form.brand} onChange={v => { set("brand")(v); if(v) setErrors(e=>({...e,brand:null})); }} options={BRANDS} placeholder="Select Brand" error={errors.brand} />
        </Field>
        <Field label="Model">
          <Input value={form.model} onChange={set("model")} placeholder="e.g. Urus" />
        </Field>
        <Field label="Year" required error={errors.year}>
          <Select value={form.year} onChange={v => { set("year")(v); if(v) setErrors(e=>({...e,year:null})); }} options={YEARS} placeholder="Year" error={errors.year} />
        </Field>
        <Field label="Price (USD)" required error={errors.price}>
          <Input value={form.price} onChange={v => { set("price")(v); if(v) setErrors(e=>({...e,price:null})); }} placeholder="289000" icon={DollarSign} type="number" error={errors.price} />
        </Field>
        <Field label="Mileage">
          <Input value={form.mileage} onChange={set("mileage")} placeholder="1,200 mi" icon={Gauge} />
        </Field>
        <Field label="Status">
          <Select value={form.status} onChange={set("status")} options={STATUSES.map(s => s[0].toUpperCase() + s.slice(1))} placeholder="Status" />
        </Field>
      </div>
    </div>,

    <div key="s1" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Fuel Type"><Select value={form.fuelType} onChange={set("fuelType")} options={FUEL_TYPES} placeholder="Fuel Type" /></Field>
        <Field label="Transmission"><Select value={form.transmission} onChange={set("transmission")} options={TRANSMISSIONS} placeholder="Transmission" /></Field>
        <Field label="Exterior Color"><Input value={form.exteriorColor} onChange={set("exteriorColor")} placeholder="Grigio Telesto" icon={Palette} /></Field>
        <Field label="Interior Color"><Input value={form.interiorColor} onChange={set("interiorColor")} placeholder="Black Alcantara" icon={Palette} /></Field>
      </div>
      <Field label="VIN Number"><Input value={form.vin} onChange={set("vin")} placeholder="ZPBUA1ZL8MLA01234" icon={Hash} /></Field>
      <Field label="Description"><Textarea value={form.description} onChange={set("description")} placeholder="Describe the vehicle, history, condition..." rows={4} /></Field>
      <Field label="Features & Options" hint="Comma-separated"><Textarea value={form.features} onChange={set("features")} placeholder="Carbon Ceramic Brakes, Panoramic Roof, Night Vision..." rows={3} /></Field>
    </div>,

    <div key="s2" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Field label="Vehicle Images" hint="First image becomes the cover photo">
        <ImageUploader images={form.images} onChange={set("images")} />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Location"><Input value={form.location} onChange={set("location")} placeholder="Los Angeles, CA" icon={MapPin} /></Field>
        <Field label="Seller Name"><Input value={form.sellerName} onChange={set("sellerName")} placeholder="Full name" icon={User} /></Field>
        <Field label="Contact Number"><Input value={form.contactNumber} onChange={set("contactNumber")} placeholder="+1 (555) 000-0000" icon={Phone} /></Field>
      </div>
      <Toggle value={form.featured} onChange={set("featured")} label="Featured Listing" description="Pin at the top with a gold highlight" />
    </div>,
  ];

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={e => e.target === e.currentTarget && onClose()}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }} transition={{ duration: 0.3, ease: EASE }}
          style={{ width: "100%", maxWidth: 660, maxHeight: "92vh", overflow: "hidden", background: "#0E0C12", border: `1px solid ${T.borderHi}`, borderRadius: 16, boxShadow: `${T.shadowLg}, 0 0 60px rgba(201,168,76,0.08)`, display: "flex", flexDirection: "column" }}>

          {/* Header */}
          <div style={{ padding: "22px 26px 18px", borderBottom: `1px solid ${T.border}`, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: T.white, letterSpacing: "-0.02em" }}>
                  {initial?.id ? "Edit Listing" : "New Listing"}
                </div>
                <div style={{ fontSize: 10, color: T.mid, marginTop: 2, letterSpacing: "0.08em" }}>
                  STEP {step + 1}/{STEPS.length} — {STEPS[step].label.toUpperCase()}
                </div>
              </div>
              <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: T.card, border: `1px solid ${T.border}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: T.mid }}>
                <X size={14} />
              </button>
            </div>
            {/* Step bar */}
            <div style={{ display: "flex", gap: 4 }}>
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const active = i === step, done = i < step;
                return (
                  <button key={i} onClick={() => setStep(i)} style={{
                    flex: 1, padding: "7px 8px", borderRadius: 7,
                    border: `1px solid ${active ? T.borderGold : done ? "rgba(46,204,113,0.25)" : T.border}`,
                    background: active ? T.goldLo : done ? T.emerLo : "transparent",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    transition: "all 0.18s ease",
                  }}>
                    {done ? <Check size={11} color={T.emerald} /> : <Icon size={11} color={active ? T.gold : T.mid} />}
                    <span style={{ fontSize: 10, fontWeight: 600, color: active ? T.gold : done ? T.emerald : T.mid }}>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: "22px 26px" }}>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: EASE }}>
                {stepContent[step]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div style={{ padding: "16px 26px", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <Btn variant="ghost" onClick={() => step > 0 ? setStep(s => s - 1) : onClose()}>{step > 0 ? "← Back" : "Cancel"}</Btn>
            {step < STEPS.length - 1
              ? <Btn onClick={() => setStep(s => s + 1)}>Continue →</Btn>
              : <Btn onClick={handleSave} loading={loading}>{loading ? "Saving..." : initial?.id ? "Update" : "Create Listing"}</Btn>
            }
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── DELETE CONFIRM ───────────────────────────────────────────
function DeleteConfirm({ open, listing, onConfirm, onCancel }) {
  const { T } = useTheme();
  if (!open || !listing) return null;
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(0,0,0,0.82)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={e => e.target === e.currentTarget && onCancel()}>
        <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.22 }}
          style={{ width: "100%", maxWidth: 400, padding: 26, background: "#0E0C12", border: `1px solid rgba(192,57,43,0.3)`, borderRadius: 14, boxShadow: T.shadowLg }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: T.redLo, border: `1px solid rgba(192,57,43,0.3)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Trash2 size={16} color={T.red} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: T.white }}>Delete Listing</div>
              <div style={{ fontSize: 11, color: T.mid }}>This cannot be undone</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: T.hi, lineHeight: 1.6, marginBottom: 20, padding: "11px 13px", background: T.card, borderRadius: 8, border: `1px solid ${T.border}` }}>
            Delete <strong style={{ color: T.white }}>{listing.vehicleName}</strong>? All data and images will be permanently removed.
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="ghost" onClick={onCancel} style={{ flex: 1 }}>Cancel</Btn>
            <Btn variant="danger" onClick={onConfirm} icon={Trash2} style={{ flex: 1 }}>Delete</Btn>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── TOAST ────────────────────────────────────────────────────
function Toast({ toasts }) {
  const { T } = useTheme();
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 2000, display: "flex", flexDirection: "column", gap: 8 }}>
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div key={t.id}
            initial={{ opacity: 0, x: 48, scale: 0.92 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 48, scale: 0.92 }}
            transition={{ duration: 0.28, ease: EASE }}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 16px", borderRadius: 10, minWidth: 260, background: "#0E0C12", border: `1px solid ${t.type === "success" ? "rgba(46,204,113,0.3)" : T.borderHi}`, boxShadow: T.shadowLg }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: t.type === "success" ? T.emerLo : T.goldLo, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {t.type === "success" ? <CheckCircle2 size={13} color={T.emerald} /> : <Bell size={13} color={T.gold} />}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.white }}>{t.title}</div>
              {t.message && <div style={{ fontSize: 11, color: T.mid, marginTop: 1 }}>{t.message}</div>}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── LISTING CARD ─────────────────────────────────────────────
function ListingCard({ listing, onEdit, onDelete, view }) {
  const { T } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const coverImg = listing.images?.[0]?.url;

  if (view === "list") {
    return (
      <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        whileHover={{ borderColor: T.borderGold }}
        style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, transition: "border-color 0.18s" }}>
        <div style={{ width: 76, height: 52, borderRadius: 8, overflow: "hidden", flexShrink: 0, background: T.surface, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {coverImg
            ? <img src={coverImg} alt={listing.vehicleName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <Car size={18} color={T.dim} />
          }
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}>
            {listing.featured && <Star size={10} color={T.gold} fill={T.gold} />}
            <div style={{ fontSize: 13, fontWeight: 700, color: T.white, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{listing.vehicleName}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Badge status={listing.status} />
            <span style={{ fontSize: 11, color: T.mid }}>{listing.year}</span>
            {listing.mileage && <span style={{ fontSize: 11, color: T.mid }}>{listing.mileage} mi</span>}
            {listing.location && <span style={{ fontSize: 10, color: T.dim, display: "flex", alignItems: "center", gap: 3 }}><MapPin size={9} />{listing.location}</span>}
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, flexShrink: 0 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: T.gold }}>{fp(listing.price)}</div>
            <div style={{ fontSize: 9, color: T.mid, textTransform: "uppercase", letterSpacing: "0.08em" }}>Price</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.hi }}>{(listing.views||0).toLocaleString()}</div>
            <div style={{ fontSize: 9, color: T.mid, textTransform: "uppercase", letterSpacing: "0.08em" }}>Views</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.hi }}>{listing.inquiries||0}</div>
            <div style={{ fontSize: 9, color: T.mid, textTransform: "uppercase", letterSpacing: "0.08em" }}>Leads</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <Btn variant="ghost" size="sm" icon={Edit3} onClick={() => onEdit(listing)} />
          <Btn variant="danger" size="sm" icon={Trash2} onClick={() => onDelete(listing)} />
        </div>
      </motion.div>
    );
  }

  // ── Grid card ──
  return (
    <motion.div layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35, ease: EASE }}
      whileHover={{ y: -4 }}
      style={{
        background: T.card, border: `1px solid ${listing.featured ? T.borderGold : T.border}`,
        borderRadius: 14, overflow: "hidden", position: "relative",
        boxShadow: listing.featured ? `${T.shadow}, 0 0 24px rgba(201,168,76,0.1)` : T.shadow,
        transition: "box-shadow 0.25s ease",
      }}>

      {listing.featured && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`, zIndex: 2 }} />}

      {/* Image */}
      <div style={{ position: "relative", height: 176, background: T.surface, overflow: "hidden" }}>
        {coverImg
          ? <img src={coverImg} alt={listing.vehicleName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Car size={28} color={T.dim} />
              <div style={{ fontSize: 10, color: T.dim }}>No images</div>
            </div>
        }
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 64, background: "linear-gradient(transparent, rgba(8,8,8,0.95))" }} />

        {/* Badges top-left */}
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 5, flexWrap: "wrap" }}>
          <Badge status={listing.status} />
          {listing.featured && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 8, fontWeight: 800, padding: "3px 8px", borderRadius: 4, background: "#2A1F08", color: T.gold, border: "1px solid rgba(201,168,76,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              <Star size={7} fill={T.gold} /> Featured
            </span>
          )}
        </div>

        {/* Menu top-right */}
        <div style={{ position: "absolute", top: 10, right: 10 }}>
          <button onClick={() => setMenuOpen(m => !m)}
            style={{ width: 28, height: 28, borderRadius: 7, background: "rgba(0,0,0,0.55)", border: `1px solid ${T.border}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: T.hi }}>
            <MoreVertical size={13} />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div initial={{ opacity: 0, scale: 0.9, y: -6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                style={{ position: "absolute", top: 34, right: 0, zIndex: 20, background: "#0E0C12", border: `1px solid ${T.borderHi}`, borderRadius: 10, overflow: "hidden", minWidth: 138, boxShadow: T.shadowLg }}>
                {[
                  { label: "Edit",   icon: Edit3,  action: () => { onEdit(listing); setMenuOpen(false); }, color: T.hi },
                  { label: "Delete", icon: Trash2, action: () => { onDelete(listing); setMenuOpen(false); }, color: T.red },
                ].map((item, i) => (
                  <button key={i} onClick={item.action}
                    style={{ width: "100%", padding: "9px 13px", display: "flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", color: item.color, fontSize: 12, fontWeight: 500 }}>
                    <item.icon size={12} />{item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.white, lineHeight: 1.25, marginBottom: 3 }}>{listing.vehicleName}</div>
          <div style={{ display: "flex", gap: 5 }}>
            {listing.year && <span style={{ fontSize: 10, color: T.mid }}>{listing.year}</span>}
            {listing.mileage && <><span style={{ fontSize: 10, color: T.dim }}>·</span><span style={{ fontSize: 10, color: T.mid }}>{listing.mileage} mi</span></>}
            {listing.fuelType && <><span style={{ fontSize: 10, color: T.dim }}>·</span><span style={{ fontSize: 10, color: T.mid }}>{listing.fuelType}</span></>}
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 800, color: T.gold, letterSpacing: "-0.02em", marginBottom: 12 }}>
          {fp(listing.price)}
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
          {[{ icon: Eye, val: (listing.views||0).toLocaleString(), label: "Views" }, { icon: MessageSquare, val: listing.inquiries||0, label: "Leads" }].map((s, i) => (
            <div key={i} style={{ flex: 1, display: "flex", alignItems: "center", gap: 5, padding: "6px 9px", background: T.surface, borderRadius: 7, border: `1px solid ${T.border}` }}>
              <s.icon size={10} color={T.mid} />
              <span style={{ fontSize: 11, fontWeight: 700, color: T.hi }}>{s.val}</span>
              <span style={{ fontSize: 9, color: T.dim }}>{s.label}</span>
            </div>
          ))}
        </div>

        {listing.location && (
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
            <MapPin size={10} color={T.dim} />
            <span style={{ fontSize: 11, color: T.mid }}>{listing.location}</span>
          </div>
        )}

        <div style={{ display: "flex", gap: 6 }}>
          <Btn variant="ghost" icon={Edit3} onClick={() => onEdit(listing)} style={{ flex: 1 }} size="sm">Edit</Btn>
          <Btn variant="danger" icon={Trash2} onClick={() => onDelete(listing)} size="sm" />
        </div>
      </div>
    </motion.div>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────
function StatCard({ label, value, sub, icon: Icon, color, delay = 0 }) {
  const { T } = useTheme();
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay, ease: EASE }}
      whileHover={{ y: -2 }}
      style={{ padding: "18px 20px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, position: "relative", overflow: "hidden", boxShadow: T.shadow }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 70, height: 70, background: `radial-gradient(circle at top right, ${color}14, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}14`, border: `1px solid ${color}28`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={14} color={color} />
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, color: T.mid, textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: T.white, letterSpacing: "-0.03em" }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: T.dim, marginTop: 4 }}>{sub}</div>}
    </motion.div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────
function EmptyState({ onAdd, search }) {
  const { T } = useTheme();
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "72px 20px", textAlign: "center" }}>
      <div style={{ width: 64, height: 64, borderRadius: 16, background: T.goldLo, border: `1px solid ${T.borderGold}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
        {search ? <Search size={24} color={T.gold} /> : <Car size={24} color={T.gold} />}
      </div>
      <div style={{ fontSize: 17, fontWeight: 700, color: T.white, marginBottom: 8 }}>
        {search ? "No results found" : "No listings yet"}
      </div>
      <div style={{ fontSize: 13, color: T.mid, maxWidth: 300, lineHeight: 1.6, marginBottom: 22 }}>
        {search ? `Nothing matched "${search}". Try adjusting your search or filters.` : "Add your first vehicle to start building your inventory."}
      </div>
      {!search && <Btn icon={Plus} size="lg" onClick={onAdd}>Add First Listing</Btn>}
    </motion.div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────
export default function ListingsPage() {
  const { T } = useTheme();
  const STATUS_CFG = getStatusCfg(T);
  const [listings, setListings] = useState(SEED_LISTINGS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editListing, setEditListing] = useState(null);
  const [deleteListing, setDeleteListing] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [page, setPage] = useState(1);
  const PER_PAGE = 9;

  const toast = (title, message, type = "success") => {
    const id = uid();
    setToasts(t => [...t, { id, title, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3600);
  };

  const openAdd    = () => { setEditListing(null); setModalOpen(true); };
  const openEdit   = (l) => { setEditListing(l); setModalOpen(true); };
  const openDelete = (l) => setDeleteListing(l);

  const handleSave = (data) => {
    const isEdit = listings.some(l => l.id === data.id);
    if (isEdit) {
      setListings(ls => ls.map(l => l.id === data.id ? data : l));
      toast("Listing Updated", `${data.vehicleName} has been updated.`);
    } else {
      setListings(ls => [{ ...data, views: 0, inquiries: 0 }, ...ls]);
      toast("Listing Created", `${data.vehicleName} is now live.`);
    }
    setPage(1);
  };

  const handleDelete = () => {
    if (!deleteListing) return;
    setListings(ls => ls.filter(l => l.id !== deleteListing.id));
    toast("Deleted", `${deleteListing.vehicleName} removed.`, "info");
    setDeleteListing(null);
  };

  const filtered = listings
    .filter(l => {
      const q = search.toLowerCase();
      const matchSearch = !q || l.vehicleName.toLowerCase().includes(q) || l.brand.toLowerCase().includes(q) || l.model.toLowerCase().includes(q) || l.location?.toLowerCase().includes(q);
      const matchStatus = filterStatus === "all" || l.status === filterStatus;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sort === "newest")   return b.createdAt - a.createdAt;
      if (sort === "oldest")   return a.createdAt - b.createdAt;
      if (sort === "price_hi") return Number(b.price) - Number(a.price);
      if (sort === "price_lo") return Number(a.price) - Number(b.price);
      if (sort === "views")    return (b.views||0) - (a.views||0);
      return 0;
    });

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore   = paginated.length < filtered.length;

  const active  = listings.filter(l => l.status === "active").length;
  const sold    = listings.filter(l => l.status === "sold").length;
  const pending = listings.filter(l => l.status === "pending").length;
  const totalViews = listings.reduce((s, l) => s + (l.views || 0), 0);

  const STATS = [
    { label: "Total Listings", value: listings.length, sub: `${active} active · ${pending} pending`, icon: Package,     color: T.gold     },
    { label: "Active",         value: active,          sub: "Available now",                          icon: Zap,          color: T.emerald  },
    { label: "Sold",           value: sold,            sub: "This session",                           icon: CheckCircle2, color: T.violet   },
    { label: "Total Views",    value: totalViews.toLocaleString(), sub: "Across all listings",        icon: TrendingUp,   color: "#E07B39"  },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        :root {
          --font-body: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-mono: 'DM Mono', 'Courier New', monospace;
        }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: ${T.bg}; color: ${T.white}; font-family: var(--font-body); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.2); border-radius: 99px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        input, select, textarea { color-scheme: dark; font-family: var(--font-body); }
        input::placeholder, textarea::placeholder { color: ${T.dim}; }
        option { background: #0D0C10 !important; }
        button { font-family: var(--font-body); }
        button:focus-visible { outline: 2px solid ${T.gold}; outline-offset: 2px; }
      `}</style>

      {/* Atmosphere */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", right: "-5%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 60%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-15%", left: "-8%", width: "35vw", height: "35vw", background: "radial-gradient(circle, rgba(139,111,212,0.03) 0%, transparent 60%)", borderRadius: "50%" }} />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.018 }}>
          <defs><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.8" fill="white" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div style={{ minHeight: "100vh", position: "relative", zIndex: 1, padding: "36px 28px 80px", maxWidth: 1380, margin: "0 auto" }}>

        {/* ── Page Header ── */}
        <motion.div initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 36 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: T.white, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 8 }}>
              Vehicle Listings
            </h1>
            <p style={{ fontSize: 13, color: T.mid }}>
              {listings.length} vehicles &nbsp;·&nbsp; {active} active &nbsp;·&nbsp; {sold} sold
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="ghost" icon={RefreshCw} onClick={() => toast("Synced", "Listings refreshed.", "success")} size="sm">Sync</Btn>
            <Btn icon={Plus} onClick={openAdd} size="lg">Add Listing</Btn>
          </div>
        </motion.div>

        {/* ── Stats ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10, marginBottom: 28 }}>
          {STATS.map((s, i) => <StatCard key={s.label} {...s} delay={i * 0.06} />)}
        </div>

        {/* ── Controls bar ── */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
          style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap", alignItems: "center", padding: "12px 16px", background: T.card, border: `1px solid ${T.border}`, borderRadius: 12 }}>

          {/* Search */}
          <div style={{ flex: 1, minWidth: 190, position: "relative" }}>
            <Search size={13} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: T.mid, pointerEvents: "none" }} />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search name, brand, location..."
              style={{ ...baseInput(T, false, false), paddingLeft: 34, fontSize: 12 }} />
          </div>

          {/* Status filter */}
          <div style={{ display: "flex", gap: 4 }}>
            {["all","active","pending","sold"].map(s => (
              <button key={s} onClick={() => { setFilterStatus(s); setPage(1); }} style={{
                padding: "6px 13px", borderRadius: 7, border: `1px solid ${filterStatus === s ? T.borderGold : T.border}`,
                background: filterStatus === s ? T.goldLo : "transparent",
                color: filterStatus === s ? T.gold : T.mid,
                fontSize: 10, fontWeight: 600, cursor: "pointer", letterSpacing: "0.06em",
                textTransform: "capitalize", transition: "all 0.15s ease",
              }}>{s === "all" ? "All" : s}</button>
            ))}
          </div>

          {/* Sort */}
          <div style={{ position: "relative", minWidth: 150 }}>
            <ArrowUpDown size={11} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: T.mid, pointerEvents: "none" }} />
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{ ...baseInput(T, false, false), paddingLeft: 28, fontSize: 11 }}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price_hi">Price: High → Low</option>
              <option value="price_lo">Price: Low → High</option>
              <option value="views">Most Viewed</option>
            </select>
          </div>

          {/* View toggle */}
          <div style={{ display: "flex", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
            {[{ mode: "grid", Icon: LayoutGrid }, { mode: "list", Icon: List }].map(({ mode, Icon }) => (
              <button key={mode} onClick={() => setViewMode(mode)} style={{
                padding: "7px 11px", background: viewMode === mode ? T.goldLo : "none",
                border: "none", cursor: "pointer", color: viewMode === mode ? T.gold : T.mid, transition: "all 0.15s ease",
              }}><Icon size={13} /></button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        {(search || filterStatus !== "all") && (
          <div style={{ fontSize: 11, color: T.mid, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
            <span><strong style={{ color: T.hi }}>{filtered.length}</strong> result{filtered.length !== 1 ? "s" : ""}</span>
            {search && <span>for "<strong style={{ color: T.gold }}>{search}</strong>"</span>}
            {filterStatus !== "all" && <span>· <strong style={{ color: STATUS_CFG[filterStatus]?.color }}>{filterStatus}</strong></span>}
            <button onClick={() => { setSearch(""); setFilterStatus("all"); }}
              style={{ color: T.mid, background: "none", border: `1px solid ${T.border}`, borderRadius: 5, cursor: "pointer", fontSize: 10, padding: "2px 8px" }}>
              Clear ×
            </button>
          </div>
        )}

        {/* Listings */}
        {filtered.length === 0 ? (
          <EmptyState onAdd={openAdd} search={search} />
        ) : (
          <>
            <motion.div layout style={{
              display: viewMode === "grid" ? "grid" : "flex",
              gridTemplateColumns: viewMode === "grid" ? "repeat(auto-fill, minmax(295px, 1fr))" : undefined,
              flexDirection: viewMode === "list" ? "column" : undefined,
              gap: 12,
            }}>
              <AnimatePresence mode="popLayout">
                {paginated.map(listing => (
                  <ListingCard key={listing.id} listing={listing} onEdit={openEdit} onDelete={openDelete} view={viewMode} />
                ))}
              </AnimatePresence>
            </motion.div>

            {hasMore && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
                <Btn variant="ghost" icon={ChevronDown} onClick={() => setPage(p => p + 1)} size="lg">
                  Load More ({filtered.length - paginated.length} remaining)
                </Btn>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modalOpen && (
          <ListingModal open={modalOpen} onClose={() => { setModalOpen(false); setEditListing(null); }} onSave={handleSave} initial={editListing} />
        )}
      </AnimatePresence>
      <DeleteConfirm open={!!deleteListing} listing={deleteListing} onConfirm={handleDelete} onCancel={() => setDeleteListing(null)} />
      <Toast toasts={toasts} />
    </>
  );
}