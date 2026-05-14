"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Route, Truck, MapPin, Clock, ChevronRight, Search,
  Plus, Upload, Download, X, ArrowUpRight,
  ArrowDownRight, MoreHorizontal, User, Fuel, FileText,
  Phone, Edit, XCircle, CheckCircle, AlertCircle, Circle,
  RefreshCw, SlidersHorizontal, Navigation, PackageCheck,
  ChevronLeft
} from "lucide-react";

// ─── Mock data ────────────────────────────────────────────────────────────────
const ROUTES = [
  { id:"RT-0041", pickup:"Los Angeles, CA", delivery:"Phoenix, AZ", driver:"Marcus Webb", vehicles:4, distance:"370 mi", eta:"Today, 6:30 PM", status:"Active", progress:68, truck:"TRK-112", fuel:"$94", notes:"Handle with care – classic vehicle cargo.", customer:"AutoMax LLC" },
  { id:"RT-0042", pickup:"Houston, TX", delivery:"Dallas, TX", driver:"Priya Singh", vehicles:2, distance:"240 mi", eta:"Today, 4:00 PM", status:"Delayed", progress:41, truck:"TRK-087", fuel:"$62", notes:"Customer requested photo proof on delivery.", customer:"CarBridge Inc." },
  { id:"RT-0043", pickup:"Chicago, IL", delivery:"Detroit, MI", driver:"James Okafor", vehicles:6, distance:"280 mi", eta:"Tomorrow, 9:00 AM", status:"Scheduled", progress:0, truck:"TRK-203", fuel:"$78", notes:"Multi-stop route – confirm checkpoints.", customer:"Midwest Auto Group" },
  { id:"RT-0044", pickup:"Miami, FL", delivery:"Atlanta, GA", driver:"Sofia Reyes", vehicles:3, distance:"660 mi", eta:"Completed", status:"Completed", progress:100, truck:"TRK-055", fuel:"$148", notes:"Delivered on time. No issues reported.", customer:"Southern Fleet Co." },
  { id:"RT-0045", pickup:"Seattle, WA", delivery:"Portland, OR", driver:"Tom Nakamura", vehicles:1, distance:"175 mi", eta:"Today, 2:15 PM", status:"Active", progress:82, truck:"TRK-301", fuel:"$44", notes:"Single vehicle – private buyer.", customer:"Pacific Auto Sales" },
  { id:"RT-0046", pickup:"Denver, CO", delivery:"Salt Lake City, UT", driver:"Aisha Johnson", vehicles:5, distance:"525 mi", eta:"Cancelled", status:"Cancelled", progress:0, truck:"TRK-190", fuel:"—", notes:"Route cancelled by customer.", customer:"Mountain Transport" },
  { id:"RT-0047", pickup:"New York, NY", delivery:"Boston, MA", driver:"Carlos Mendez", vehicles:2, distance:"215 mi", eta:"Tomorrow, 11:30 AM", status:"Scheduled", progress:0, truck:"TRK-044", fuel:"$58", notes:"Express delivery requested.", customer:"EastCoast Motors" },
  { id:"RT-0048", pickup:"San Francisco, CA", delivery:"Las Vegas, NV", driver:"Rachel Kim", vehicles:7, distance:"570 mi", eta:"Today, 8:00 PM", status:"Active", progress:55, truck:"TRK-278", fuel:"$132", notes:"Oversized load – wide load permit required.", customer:"Vegas AutoAuction" },
];



const TIMELINE = [
  { label: "Route Created", done: true },
  { label: "Pickup Completed", done: true },
  { label: "In Transit", done: true },
  { label: "Checkpoint A", done: false },
  { label: "Delivered", done: false },
];

const getStatusCfg = (T) => ({
  Active:    { color: T.green,  bg: T.greenDim,  icon: Navigation },
  Scheduled: { color: T.blue,   bg: T.blueDim,   icon: Clock },
  Delayed:   { color: T.danger, bg: T.dangerDim, icon: AlertCircle },
  Completed: { color: T.gold,   bg: T.goldDim,   icon: CheckCircle },
  Cancelled: { color: T.muted,  bg: "rgba(90,90,104,0.15)", icon: XCircle },
});

const getStats = (T) => [
  { label: "Active Routes",         value: 3,   unit: "",  trend: +2,  icon: Route,        color: T.blue },
  { label: "Vehicles In Transit",   value: 12,  unit: "",  trend: +5,  icon: Truck,        color: T.gold },
  { label: "Completed Today",       value: 7,   unit: "",  trend: +1,  icon: PackageCheck, color: T.green },
  { label: "Delayed Routes",        value: 1,   unit: "",  trend: -1,  icon: AlertCircle,  color: T.danger },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = { initial:{opacity:0,y:16}, animate:{opacity:1,y:0}, transition:{duration:0.35,ease:[0.22,1,0.36,1]} };

function StatusBadge({ status }) {
  const { T } = useTheme();
  const STATUS_CFG = getStatusCfg(T);
  const cfg = STATUS_CFG[status] || {};
  const Icon = cfg.icon || Circle;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:11, fontWeight:600,
      letterSpacing:"0.03em", padding:"3px 10px", borderRadius:20,
      color: cfg.color, background: cfg.bg }}>
      <Icon size={11} strokeWidth={2.5} />
      {status}
    </span>
  );
}

function ProgressBar({ value, status }) {
  const { T } = useTheme();
  const color = status === "Delayed" ? T.danger : status === "Completed" ? T.green : T.gold;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ flex:1, height:4, borderRadius:4, background: T.borderDim, overflow:"hidden" }}>
        <motion.div
          initial={{ width:0 }}
          animate={{ width:`${value}%` }}
          transition={{ duration:0.8, ease:[0.22,1,0.36,1] }}
          style={{ height:"100%", borderRadius:4, background:color }}
        />
      </div>
      <span style={{ fontSize:11, color:T.muted, minWidth:28, textAlign:"right" }}>{value}%</span>
    </div>
  );
}

function StatsCard({ stat, delay }) {
  const { T } = useTheme();
  const Icon = stat.icon;
  const isPos = stat.trend >= 0;
  return (
    <motion.div {...fadeUp} transition={{ duration:0.35, delay, ease:[0.22,1,0.36,1] }}
      whileHover={{ y:-2 }}
      style={{ background:T.surface, border:`1px solid ${T.borderDim}`, borderRadius:14,
        padding:"20px 22px", display:"flex", flexDirection:"column", gap:16, cursor:"default",
        transition:"border-color 0.2s" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ width:36, height:36, borderRadius:10, background:`${stat.color}18`,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Icon size={17} color={stat.color} strokeWidth={2} />
        </div>
        <span style={{ fontSize:11, fontWeight:600, color: isPos ? T.green : T.danger,
          display:"flex", alignItems:"center", gap:3 }}>
          {isPos ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
          {Math.abs(stat.trend)} today
        </span>
      </div>
      <div>
        <div style={{ fontSize:30, fontWeight:700, color:T.text, letterSpacing:"-0.02em", lineHeight:1 }}>
          {stat.value}
        </div>
        <div style={{ fontSize:12, color:T.muted, marginTop:5 }}>{stat.label}</div>
      </div>
    </motion.div>
  );
}

function SearchToolbar({ search, setSearch, statusFilter, setStatusFilter }) {
  const { T } = useTheme();
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
      <div style={{ position:"relative", flex:1, minWidth:200 }}>
        <Search size={14} color={T.muted} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search routes, drivers, locations..."
          style={{ width:"100%", background:T.surface2, border:`1px solid ${T.borderDim}`,
            borderRadius:10, padding:"9px 12px 9px 36px", fontSize:13, color:T.text,
            outline:"none", boxSizing:"border-box" }}
        />
      </div>
      {["All","Active","Scheduled","Delayed","Completed","Cancelled"].map(s => (
        <button key={s} onClick={() => setStatusFilter(s)}
          style={{ padding:"8px 14px", borderRadius:8, fontSize:12, fontWeight:500, cursor:"pointer",
            border:`1px solid ${statusFilter===s ? T.gold : T.borderDim}`,
            background: statusFilter===s ? T.goldDim : "transparent",
            color: statusFilter===s ? T.goldLight : T.muted,
            transition:"all 0.15s" }}>
          {s}
        </button>
      ))}
      <button style={{ display:"flex", alignItems:"center", gap:6, padding:"8px 14px",
        borderRadius:8, fontSize:12, color:T.muted, border:`1px solid ${T.borderDim}`,
        background:"transparent", cursor:"pointer" }}>
        <SlidersHorizontal size={13} /> Filters
      </button>
    </div>
  );
}

function RouteDrawer({ route, onClose }) {
  const { T } = useTheme();
  const tl = route ? TIMELINE.map((t,i) => ({
    ...t,
    done: i < Math.ceil((route.progress / 100) * TIMELINE.length)
  })) : [];

  return (
    <AnimatePresence>
      {route && (
        <>
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={onClose}
            style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:40 }}
          />
          <motion.div
            initial={{ x:"100%" }} animate={{ x:0 }} exit={{ x:"100%" }}
            transition={{ type:"spring", damping:30, stiffness:280 }}
            style={{ position:"fixed", right:0, top:0, bottom:0, width:420, maxWidth:"95vw",
              background:T.surface, borderLeft:`1px solid ${T.borderDim}`, zIndex:50,
              overflowY:"auto", display:"flex", flexDirection:"column" }}>
            
            {/* Drawer header */}
            <div style={{ padding:"20px 24px 18px", borderBottom:`1px solid ${T.borderDim}`,
              display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
              <div>
                <div style={{ fontSize:11, color:T.muted, marginBottom:4 }}>Route Details</div>
                <div style={{ fontSize:17, fontWeight:700, color:T.text }}>{route.id}</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <StatusBadge status={route.status} />
                <button onClick={onClose} style={{ background:"transparent", border:"none",
                  cursor:"pointer", padding:6, borderRadius:8, color:T.muted }}>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div style={{ flex:1, padding:"20px 24px", display:"flex", flexDirection:"column", gap:20 }}>
              {/* Route info */}
              <Section title="Route Information">
                <InfoRow icon={MapPin} label="Pickup" val={route.pickup} />
                <InfoRow icon={MapPin} label="Delivery" val={route.delivery} />
                <InfoRow icon={User} label="Driver" val={route.driver} />
                <InfoRow icon={Truck} label="Truck" val={route.truck} />
                <InfoRow icon={Clock} label="ETA" val={route.eta} />
                <InfoRow icon={Fuel} label="Fuel Estimate" val={route.fuel} />
                <InfoRow icon={FileText} label="Notes" val={route.notes} />
                <InfoRow icon={User} label="Customer" val={route.customer} />
              </Section>

              {/* Progress */}
              <Section title="Progress">
                <div style={{ marginBottom:12 }}>
                  <ProgressBar value={route.progress} status={route.status} />
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:0, marginTop:8 }}>
                  {tl.map((step, i) => (
                    <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                        <div style={{ width:20, height:20, borderRadius:"50%", flexShrink:0,
                          background: step.done ? T.goldDim : "rgba(255,255,255,0.05)",
                          border: `2px solid ${step.done ? T.gold : T.borderDim}`,
                          display:"flex", alignItems:"center", justifyContent:"center" }}>
                          {step.done && <CheckCircle size={11} color={T.gold} />}
                        </div>
                        {i < tl.length-1 && (
                          <div style={{ width:2, height:24, background: step.done ? T.goldDim : T.borderDim, margin:"2px 0" }} />
                        )}
                      </div>
                      <div style={{ paddingBottom: i < tl.length-1 ? 0 : 0, paddingTop:1 }}>
                        <div style={{ fontSize:12, color: step.done ? T.text : T.muted, fontWeight: step.done ? 500 : 400 }}>
                          {step.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Actions */}
              <Section title="Actions">
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {[
                    { label:"Update Status", icon:RefreshCw, color:T.blue },
                    { label:"Reassign Driver", icon:User, color:T.violet },
                    { label:"Contact Driver", icon:Phone, color:T.green },
                    { label:"Edit Route", icon:Edit, color:T.gold },
                    { label:"Cancel Route", icon:XCircle, color:T.danger },
                  ].map(a => (
                    <DrawerAction key={a.label} {...a} />
                  ))}
                </div>
              </Section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Section({ title, children }) {
  const { T } = useTheme();
  return (
    <div>
      <div style={{ fontSize:11, fontWeight:600, color:T.muted, letterSpacing:"0.07em",
        textTransform:"uppercase", marginBottom:12 }}>{title}</div>
      {children}
    </div>
  );
}

function InfoRow({ icon: Icon, label, val }) {
  const { T } = useTheme();
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"8px 0",
      borderBottom:`1px solid ${T.borderDim}` }}>
      <Icon size={13} color={T.muted} style={{ marginTop:2, flexShrink:0 }} />
      <span style={{ fontSize:12, color:T.muted, minWidth:80, flexShrink:0 }}>{label}</span>
      <span style={{ fontSize:12, color:T.text, flex:1, textAlign:"right" }}>{val}</span>
    </div>
  );
}

function DrawerAction({ label, icon: Icon, color }) {
  const { T } = useTheme();
  return (
    <motion.button whileHover={{ x:2 }} whileTap={{ scale:0.98 }}
      style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"10px 14px",
        borderRadius:10, background:"transparent", border:`1px solid ${T.borderDim}`,
        cursor:"pointer", color:T.text, fontSize:13, textAlign:"left", transition:"border-color 0.15s" }}>
      <Icon size={14} color={color} strokeWidth={2} />
      {label}
      <ChevronRight size={13} color={T.muted} style={{ marginLeft:"auto" }} />
    </motion.button>
  );
}

function RouteRow({ route, onClick, delay }) {
  const { T } = useTheme();
  return (
    <motion.tr
      initial={{ opacity:0, y:8 }}
      animate={{ opacity:1, y:0 }}
      transition={{ duration:0.28, delay }}
      whileHover={{ backgroundColor:"rgba(255,255,255,0.025)" }}
      onClick={() => onClick(route)}
      style={{ cursor:"pointer", borderBottom:`1px solid ${T.borderDim}` }}>
      <Td><span style={{ fontFamily:"monospace", fontSize:12, color:T.gold }}>{route.id}</span></Td>
      <Td><span style={{ fontSize:13, color:T.text }}>{route.pickup}</span></Td>
      <Td><span style={{ fontSize:13, color:T.text }}>{route.delivery}</span></Td>
      <Td>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:26, height:26, borderRadius:8, background:T.surface2,
            display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <User size={12} color={T.muted} />
          </div>
          <span style={{ fontSize:12, color:T.text }}>{route.driver}</span>
        </div>
      </Td>
      <Td><span style={{ fontSize:13, color:T.text, fontWeight:600 }}>{route.vehicles}</span></Td>
      <Td><span style={{ fontSize:12, color:T.muted }}>{route.distance}</span></Td>
      <Td><span style={{ fontSize:12, color:T.muted }}>{route.eta}</span></Td>
      <Td><StatusBadge status={route.status} /></Td>
      <Td style={{ minWidth:140 }}><ProgressBar value={route.progress} status={route.status} /></Td>
      <Td>
        <button onClick={e => { e.stopPropagation(); }}
          style={{ background:"transparent", border:"none", cursor:"pointer", padding:6,
            borderRadius:6, color:T.muted }}>
          <MoreHorizontal size={16} />
        </button>
      </Td>
    </motion.tr>
  );
}

function Td({ children, style }) {
  return (
    <td style={{ padding:"13px 14px", verticalAlign:"middle", ...style }}>
      {children}
    </td>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function RoutesManagement() {
  const { T } = useTheme();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRoute, setSelectedRoute] = useState(null);

  const filtered = ROUTES.filter(r => {
    const matchSearch = !search ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.pickup.toLowerCase().includes(search.toLowerCase()) ||
      r.delivery.toLowerCase().includes(search.toLowerCase()) ||
      r.driver.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      {/* Page header */}
      <motion.div {...fadeUp} style={{ marginBottom:28 }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between",
          flexWrap:"wrap", gap:16 }}>
          <div>
            <h1 style={{ fontSize:24, fontWeight:700, color:T.text, margin:0,
              letterSpacing:"-0.025em" }}>Routes Management</h1>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginTop:8, flexWrap:"wrap" }}>
              <Chip color={T.green}  label="3 active routes" />
              <Chip color={T.blue}   label="7 deliveries today" />
              <Chip color={T.danger} label="1 delayed" />
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <HeaderBtn label="Export" icon={Download} />
            <HeaderBtn label="Import Routes" icon={Upload} />
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
              style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px",
                borderRadius:10, background:T.gold, border:"none", cursor:"pointer",
                color:"#0d0d10", fontSize:13, fontWeight:700 }}>
              <Plus size={15} strokeWidth={2.5} /> Create Route
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {getStats(T).map((s,i) => <StatsCard key={s.label} stat={s} delay={i*0.06} />)}
      </div>

      {/* Toolbar */}
      <motion.div {...fadeUp} transition={{ duration:0.35, delay:0.18, ease:[0.22,1,0.36,1] }}
        style={{ marginBottom:16 }}>
        <SearchToolbar
          search={search} setSearch={setSearch}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
        />
      </motion.div>

      {/* Table */}
      <motion.div {...fadeUp} transition={{ duration:0.35, delay:0.22, ease:[0.22,1,0.36,1] }}
        style={{ background:T.surface, border:`1px solid ${T.borderDim}`, borderRadius:14,
          overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:980 }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${T.borderDim}`, background:T.surface2 }}>
                {["Route ID","Pickup","Delivery","Driver","Vehicles","Distance","ETA","Status","Progress",""].map(h => (
                  <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:11,
                    fontWeight:600, color:T.muted, letterSpacing:"0.05em",
                    textTransform:"uppercase", whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((r, i) => (
                  <RouteRow key={r.id} route={r} onClick={setSelectedRoute} delay={i*0.04} />
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} style={{ padding:"40px 20px", textAlign:"center",
                    color:T.muted, fontSize:13 }}>
                    No routes match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding:"12px 18px", borderTop:`1px solid ${T.borderDim}`,
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:12, color:T.muted }}>{filtered.length} of {ROUTES.length} routes</span>
          <div style={{ display:"flex", gap:4 }}>
            <PageBtn><ChevronLeft size={14} /></PageBtn>
            <PageBtn active>1</PageBtn>
            <PageBtn>2</PageBtn>
            <PageBtn><ChevronRight size={14} /></PageBtn>
          </div>
        </div>
      </motion.div>

      {/* Route Detail Drawer */}
      <RouteDrawer route={selectedRoute} onClose={() => setSelectedRoute(null)} />
    </>
  );
}

// ─── Small UI helpers ─────────────────────────────────────────────────────────
function Chip({ color, label }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:11,
      color, background:`${color}18`, padding:"3px 10px", borderRadius:20, fontWeight:500 }}>
      <span style={{ width:5, height:5, borderRadius:"50%", background:color, display:"inline-block" }} />
      {label}
    </span>
  );
}

function HeaderBtn({ label, icon: Icon }) {
  const { T } = useTheme();
  return (
    <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
      style={{ display:"flex", alignItems:"center", gap:6, padding:"8px 14px",
        borderRadius:10, background:"transparent",
        border:`1px solid ${T.borderDim}`, cursor:"pointer",
        color:T.muted, fontSize:13 }}>
      <Icon size={14} /> {label}
    </motion.button>
  );
}

function PageBtn({ children, active }) {
  const { T } = useTheme();
  return (
    <button style={{ width:30, height:30, display:"flex", alignItems:"center",
      justifyContent:"center", borderRadius:7, fontSize:12, cursor:"pointer",
      background: active ? T.goldDim : "transparent",
      border: `1px solid ${active ? T.gold : T.borderDim}`,
      color: active ? T.gold : T.muted }}>
      {children}
    </button>
  );
}