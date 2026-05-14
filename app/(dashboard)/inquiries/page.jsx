"use client"
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Search, Download, Plus, X, ChevronRight, ChevronLeft,
  Phone, Mail, Car, DollarSign, Clock, Tag, MessageSquare,
  CheckCircle2, XCircle, ArrowUp, ArrowDown, Send, Archive,
  CalendarDays, Bell, Edit3, UserCheck, Zap, Globe, MapPin,
  SlidersHorizontal, PhoneCall, Inbox,
} from "lucide-react";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const AVI_PALETTE = ["#4f85f6","#8b5cf6","#22c55e","#f59e0b","#ec4899","#06b6d4","#f97316"];
function aviColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return AVI_PALETTE[Math.abs(h) % AVI_PALETTE.length];
}
function ini(name) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const INQUIRIES = [
  {
    id:"INQ-2401", name:"Alexander Hartwell",   email:"a.hartwell@gmail.com",
    phone:"+1 (310) 555-0192", vehicle:"Lamborghini Urus S",   vehicleYear:"2024",
    budget:"$280K – $320K", type:"Purchase",   status:"Negotiating", priority:"High",
    date:"2025-05-09", agent:"Marcus Chen",     agentIni:"MC",
    unread:true,  source:"Website",   lastContact:"May 8, 2025", pref:"Phone",
    location:"Beverly Hills, CA",
    notes:"Serious buyer. Pearl White with full Carbon Package. Ready to sign this week.",
    activity:[
      {t:"call",   text:"Called client — discussed trim options",         when:"May 8, 10:30 AM", who:"Marcus Chen"},
      {t:"note",   text:"Client confirmed Pearl White + carbon package",   when:"May 7, 3:00 PM",  who:"Marcus Chen"},
      {t:"email",  text:"Sent brochure and financing options",            when:"May 6, 11:15 AM", who:"Marcus Chen"},
      {t:"new",    text:"Inquiry submitted via website",                   when:"May 5, 8:42 AM",  who:"System"},
    ],
  },
  {
    id:"INQ-2400", name:"Isabelle Montrose",     email:"i.montrose@montrose.co",
    phone:"+1 (212) 555-0847", vehicle:"Ferrari Roma Spider",  vehicleYear:"2024",
    budget:"$320K – $380K", type:"Purchase",   status:"New",         priority:"High",
    date:"2025-05-09", agent:"Sofia Laurent",   agentIni:"SL",
    unread:true,  source:"Referral",  lastContact:"—",          pref:"Email",
    location:"Manhattan, NY",
    notes:"Referred by Hartwell. Interested in Rosso Ferrari exterior. No contact made yet.",
    activity:[
      {t:"new",    text:"Inquiry received via client referral",            when:"May 9, 9:15 AM",  who:"System"},
    ],
  },
  {
    id:"INQ-2399", name:"Thomas Blackwood",      email:"t.blackwood@bw-ventures.com",
    phone:"+1 (312) 555-0314", vehicle:"Rolls-Royce Ghost",   vehicleYear:"2024",
    budget:"$400K – $500K", type:"Financing",  status:"Contacted",   priority:"High",
    date:"2025-05-08", agent:"James Harlow",    agentIni:"JH",
    unread:true,  source:"Phone",     lastContact:"May 8, 2025", pref:"Phone",
    location:"Chicago, IL",
    notes:"Exploring financing options. Pre-approved for $450K. Prefers monthly payment structure.",
    activity:[
      {t:"call",   text:"Discussed financing terms and monthly payments",  when:"May 8, 2:00 PM",  who:"James Harlow"},
      {t:"new",    text:"Inbound phone call inquiry logged",               when:"May 8, 11:00 AM", who:"System"},
    ],
  },
  {
    id:"INQ-2398", name:"Natalie Okonkwo",       email:"n.okonkwo@nkolaw.com",
    phone:"+1 (415) 555-0563", vehicle:"Porsche 911 Turbo S", vehicleYear:"2024",
    budget:"$220K – $260K", type:"Test Drive", status:"New",         priority:"Medium",
    date:"2025-05-08", agent:"Priya Nair",      agentIni:"PN",
    unread:false, source:"Instagram", lastContact:"—",          pref:"Text",
    location:"San Francisco, CA",
    notes:"Saw the Turbo S on Instagram. Wants to schedule a test drive this weekend.",
    activity:[
      {t:"new",    text:"Inquiry submitted via Instagram link",            when:"May 8, 7:20 AM",  who:"System"},
    ],
  },
  {
    id:"INQ-2397", name:"Sebastian Cross",       email:"scross@crossholdings.io",
    phone:"+1 (305) 555-0721", vehicle:"Bentley Continental GT",vehicleYear:"2023",
    budget:"$250K – $290K", type:"Trade-In",   status:"Negotiating", priority:"Medium",
    date:"2025-05-07", agent:"Marcus Chen",     agentIni:"MC",
    unread:false, source:"Website",   lastContact:"May 7, 2025", pref:"Email",
    location:"Miami, FL",
    notes:"Trading a 2021 Aston Martin DB11. Appraisal done at $148K. Negotiating final figures.",
    activity:[
      {t:"note",   text:"Trade-in appraisal completed: $148,000",         when:"May 7, 4:30 PM",  who:"Marcus Chen"},
      {t:"email",  text:"Sent appraisal report to client",                when:"May 7, 4:45 PM",  who:"Marcus Chen"},
      {t:"new",    text:"Inquiry submitted via website",                   when:"May 6, 5:30 PM",  who:"System"},
    ],
  },
  {
    id:"INQ-2396", name:"Diana Steele",          email:"diana@steelemg.com",
    phone:"+1 (617) 555-0283", vehicle:"McLaren 720S",         vehicleYear:"2024",
    budget:"$320K – $360K", type:"Purchase",   status:"Converted",   priority:"High",
    date:"2025-05-06", agent:"Sofia Laurent",   agentIni:"SL",
    unread:false, source:"Referral",  lastContact:"May 6, 2025", pref:"Email",
    location:"Boston, MA",
    notes:"Closed. Papaya Spark 720S sold for full asking. Cash purchase, delivery in 2 weeks.",
    activity:[
      {t:"check",  text:"Deal signed — full cash payment received",       when:"May 6, 1:00 PM",  who:"Sofia Laurent"},
      {t:"call",   text:"Final price confirmation call",                  when:"May 5, 3:00 PM",  who:"Sofia Laurent"},
      {t:"new",    text:"Referral inquiry received",                      when:"May 1, 10:00 AM", who:"System"},
    ],
  },
  {
    id:"INQ-2395", name:"Rafael Delacroix",      email:"r.delacroix@delacroix.fr",
    phone:"+1 (424) 555-0938", vehicle:"Bugatti Chiron",       vehicleYear:"2023",
    budget:"$3.2M – $3.8M", type:"Purchase",   status:"Contacted",   priority:"High",
    date:"2025-05-05", agent:"James Harlow",    agentIni:"JH",
    unread:false, source:"Showroom",  lastContact:"May 5, 2025", pref:"Phone",
    location:"Los Angeles, CA",
    notes:"European client visiting LA. Seriously interested in the Chiron Super Sport edition.",
    activity:[
      {t:"note",   text:"In-person showroom visit completed",             when:"May 5, 11:00 AM", who:"James Harlow"},
      {t:"new",    text:"Walk-in showroom inquiry logged",                when:"May 5, 10:30 AM", who:"System"},
    ],
  },
  {
    id:"INQ-2394", name:"Vivienne Park",         email:"vpark@parkventures.kr",
    phone:"+1 (206) 555-0456", vehicle:"Aston Martin DBX707",  vehicleYear:"2024",
    budget:"$230K – $260K", type:"Test Drive", status:"Contacted",   priority:"Medium",
    date:"2025-05-05", agent:"Priya Nair",      agentIni:"PN",
    unread:false, source:"Google",    lastContact:"May 5, 2025", pref:"Email",
    location:"Seattle, WA",
    notes:"Comparing DBX707 vs Urus. Test drive booked for May 11 at 10:00 AM.",
    activity:[
      {t:"calendar",text:"Test drive scheduled for May 11, 10:00 AM",    when:"May 5, 2:00 PM",  who:"Priya Nair"},
      {t:"email",  text:"Confirmation email sent with directions",        when:"May 5, 2:05 PM",  who:"Priya Nair"},
      {t:"new",    text:"Inquiry via Google Ads landing page",            when:"May 5, 8:00 AM",  who:"System"},
    ],
  },
  {
    id:"INQ-2393", name:"Elliot Marsh",          email:"e.marsh@marshco.net",
    phone:"+1 (713) 555-0174", vehicle:"Rolls-Royce Cullinan", vehicleYear:"2024",
    budget:"$380K – $430K", type:"Financing",  status:"Closed",      priority:"Low",
    date:"2025-05-04", agent:"Daniel Voss",     agentIni:"DV",
    unread:false, source:"Website",   lastContact:"May 4, 2025", pref:"Phone",
    location:"Houston, TX",
    notes:"Lost to competitor offering higher trade-in. Opportunity to re-engage in 6 months.",
    activity:[
      {t:"close",  text:"Inquiry closed — lost to competitor",           when:"May 4, 5:00 PM",  who:"Daniel Voss"},
      {t:"call",   text:"Follow-up call — client declined",              when:"May 4, 4:00 PM",  who:"Daniel Voss"},
      {t:"new",    text:"Website inquiry received",                       when:"May 3, 9:00 AM",  who:"System"},
    ],
  },
  {
    id:"INQ-2392", name:"Charlotte Wren",        email:"cwren@wrenstudio.com",
    phone:"+1 (503) 555-0829", vehicle:"Ferrari Purosangue",   vehicleYear:"2024",
    budget:"$390K – $450K", type:"Purchase",   status:"Negotiating", priority:"High",
    date:"2025-05-04", agent:"Sofia Laurent",   agentIni:"SL",
    unread:false, source:"Referral",  lastContact:"May 4, 2025", pref:"Phone",
    location:"Portland, OR",
    notes:"First-time Ferrari buyer. Needs extended warranty and paint protection in deal.",
    activity:[
      {t:"call",   text:"Negotiation call — warranty terms discussed",    when:"May 4, 3:00 PM",  who:"Sofia Laurent"},
      {t:"new",    text:"Referral inquiry submitted",                      when:"May 3, 1:00 PM",  who:"System"},
    ],
  },
  {
    id:"INQ-2391", name:"Marcus Webb",           email:"m.webb@webbcapital.com",
    phone:"+1 (404) 555-0362", vehicle:"Lamborghini Huracán STO",vehicleYear:"2024",
    budget:"$340K – $380K", type:"Purchase",   status:"Converted",   priority:"High",
    date:"2025-05-03", agent:"Marcus Chen",     agentIni:"MC",
    unread:false, source:"Website",   lastContact:"May 3, 2025", pref:"Email",
    location:"Atlanta, GA",
    notes:"Sold. Arancio Borealis STO. Delivery confirmed May 15.",
    activity:[
      {t:"check",  text:"Vehicle sold — delivery May 15 confirmed",      when:"May 3, 2:30 PM",  who:"Marcus Chen"},
      {t:"new",    text:"Website inquiry received",                       when:"Apr 28, 9:00 AM", who:"System"},
    ],
  },
  {
    id:"INQ-2390", name:"Lydia Fontaine",        email:"l.fontaine@fontaineco.ca",
    phone:"+1 (514) 555-0193", vehicle:"Maserati MC20",         vehicleYear:"2024",
    budget:"$230K – $270K", type:"Trade-In",   status:"New",         priority:"Medium",
    date:"2025-05-03", agent:"Priya Nair",      agentIni:"PN",
    unread:false, source:"Instagram", lastContact:"—",          pref:"Text",
    location:"Montreal, QC",
    notes:"Trading a 2022 Ghibli Trofeo. Very early stage — no contact yet.",
    activity:[
      {t:"new",    text:"Inquiry submitted via Instagram Story",          when:"May 3, 6:15 AM",  who:"System"},
    ],
  },
];

const STATS = [
  {label:"Total Inquiries",     value:"248", change:"+12%", icon:Inbox,     color:"blue"},
  {label:"New Leads",           value:"34",  change:"+8%",  icon:Zap,       color:"violet"},
  {label:"Test Drive Requests", value:"19",  change:"+3",   icon:Car,       color:"amber"},
  {label:"Converted",           value:"12",  change:"4.8%", icon:UserCheck, color:"green"},
];

const STATUSES = ["All","New","Contacted","Negotiating","Converted","Closed"];
const TYPES    = ["All","Purchase","Financing","Test Drive","Trade-In"];

// ─── ATOMS ────────────────────────────────────────────────────────────────────
function StatusBadge({status}) {
  const { T } = useTheme();
  const cfg = {
    New:         {bg:T.blueDim,    c:T.blue,   b:"rgba(79,133,246,0.25)"},
    Contacted:   {bg:T.violetDim,  c:T.violet, b:"rgba(139,92,246,0.25)"},
    Negotiating: {bg:T.amberDim,   c:T.amber,  b:"rgba(245,158,11,0.25)"},
    Converted:   {bg:T.greenDim,   c:T.green,  b:"rgba(34,197,94,0.25)"},
    Closed:      {bg:T.slateDim,   c:T.muted,  b:"rgba(51,65,85,0.45)"},
  }[status]||{bg:T.slateDim,c:T.muted,b:T.border};
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"3px 8px",borderRadius:6,
      fontSize:11,fontWeight:600,letterSpacing:"0.02em",whiteSpace:"nowrap",
      background:cfg.bg,color:cfg.c,border:`1px solid ${cfg.b}`}}>
      <span style={{width:5,height:5,borderRadius:"50%",background:cfg.c}}/>
      {status}
    </span>
  );
}

function TypeChip({type}) {
  const { T } = useTheme();
  const c = {Purchase:T.blue,Financing:T.violet,"Test Drive":T.amber,"Trade-In":T.green}[type]||T.muted;
  return <span style={{fontSize:11,color:c,fontWeight:500}}>{type}</span>;
}

function PriorityDot({priority}) {
  const { T } = useTheme();
  const c = {High:T.red,Medium:T.amber,Low:T.muted}[priority]||T.muted;
  return <span style={{width:6,height:6,borderRadius:"50%",background:c,display:"inline-block",flexShrink:0}} title={priority}/>;
}

function Avi({name,init,size=32}) {
  const c = aviColor(name);
  return (
    <div style={{width:size,height:size,borderRadius:"50%",flexShrink:0,
      background:`${c}1a`,border:`1.5px solid ${c}33`,
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:size*0.33,fontWeight:700,color:c,letterSpacing:"0.03em"}}>
      {init||ini(name)}
    </div>
  );
}

function StatCard({stat}) {
  const { T } = useTheme();
  const Icon = stat.icon;
  const cMap = {blue:T.blue,violet:T.violet,amber:T.amber,green:T.green};
  const dMap = {blue:T.blueDim,violet:T.violetDim,amber:T.amberDim,green:T.greenDim};
  const c = cMap[stat.color], d = dMap[stat.color];
  return (
    <motion.div whileHover={{y:-2,boxShadow:`0 10px 32px ${d}`}} transition={{duration:0.2}}
      style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:14,
        padding:"18px 20px",flex:"1 1 150px",minWidth:0}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
        <div style={{width:34,height:34,borderRadius:9,background:d,border:`1px solid ${c}22`,
          display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon size={15} color={c}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:3,fontSize:10,fontWeight:700,
          color:T.green,background:T.greenDim,padding:"2px 7px",borderRadius:5}}>
          <ArrowUp size={9}/>{stat.change}
        </div>
      </div>
      <div style={{fontSize:24,fontWeight:700,color:T.text,lineHeight:1,marginBottom:3}}>{stat.value}</div>
      <div style={{fontSize:12,color:T.textSub}}>{stat.label}</div>
    </motion.div>
  );
}

function SkeletonCell({w,circle}) {
  const { T } = useTheme();
  return (
    <td style={{padding:"14px 14px"}}>
      <div style={{
        height:circle?w:11, width:circle?w:w,
        borderRadius:circle?"50%":6, background:T.surface2,
        animation:"sk 1.8s ease-in-out infinite",
      }}/>
    </td>
  );
}

function ActivityIcon({t}) {
  const { T } = useTheme();
  const M = {
    call:    {I:PhoneCall,  c:T.blue},
    email:   {I:Mail,       c:T.violet},
    note:    {I:Edit3,      c:T.amber},
    check:   {I:CheckCircle2,c:T.green},
    close:   {I:XCircle,    c:T.red},
    calendar:{I:CalendarDays,c:T.violet},
    new:     {I:Bell,       c:T.muted},
  };
  const cfg = M[t]||M.new;
  const Icon = cfg.I;
  return (
    <div style={{width:24,height:24,borderRadius:"50%",flexShrink:0,
      background:`${cfg.c}18`,border:`1px solid ${cfg.c}33`,
      display:"flex",alignItems:"center",justifyContent:"center"}}>
      <Icon size={11} color={cfg.c}/>
    </div>
  );
}

function InfoRow({icon:Icon,label,value}) {
  const { T } = useTheme();
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:9}}>
      <div style={{width:26,height:26,borderRadius:7,background:T.surface2,
        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
        <Icon size={12} color={T.muted}/>
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:10,color:T.muted,marginBottom:1}}>{label}</div>
        <div style={{fontSize:12,color:T.text,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{value}</div>
      </div>
    </div>
  );
}

function DrawerSection({title,children}) {
  const { T } = useTheme();
  return (
    <div style={{marginBottom:22}}>
      <div style={{fontSize:9,fontWeight:700,color:T.muted,letterSpacing:"0.13em",
        textTransform:"uppercase",marginBottom:10}}>{title}</div>
      {children}
    </div>
  );
}

// ─── DETAIL DRAWER ────────────────────────────────────────────────────────────
function DetailDrawer({inq,onClose,onToast}) {
  const { T } = useTheme();
  const ACTIONS = [
    {label:"Mark Contacted",  icon:CheckCircle2, color:T.blue,   fn:()=>onToast("Marked as Contacted","success")},
    {label:"Schedule Drive",  icon:CalendarDays, color:T.violet, fn:()=>onToast("Test drive scheduled","success")},
    {label:"Send Message",    icon:Send,         color:T.amber,  fn:()=>onToast("Message sent","success")},
    {label:"Archive",         icon:Archive,      color:T.muted,  fn:()=>{onToast("Inquiry archived","info");onClose();}},
  ];
  return (
    <>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
        onClick={onClose}
        style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:40,backdropFilter:"blur(2px)"}}/>
      <motion.div
        initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}
        transition={{type:"spring",stiffness:310,damping:36}}
        style={{position:"fixed",top:0,right:0,bottom:0,width:"min(460px,100vw)",
          background:T.surface,borderLeft:`1px solid ${T.border}`,
          zIndex:50,display:"flex",flexDirection:"column",overflow:"hidden"}}>

        {/* Drawer header */}
        <div style={{padding:"18px 22px 14px",borderBottom:`1px solid ${T.border}`,
          display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <Avi name={inq.name} size={42}/>
            <div>
              <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:4}}>{inq.name}</div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <StatusBadge status={inq.status}/>
                <span style={{fontSize:10,color:T.muted}}>{inq.id}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{width:30,height:30,borderRadius:7,
            border:`1px solid ${T.border}`,background:"transparent",cursor:"pointer",
            display:"flex",alignItems:"center",justifyContent:"center",color:T.muted}}>
            <X size={13}/>
          </button>
        </div>

        {/* Drawer body */}
        <div style={{flex:1,overflowY:"auto",padding:"18px 22px"}}>
          <DrawerSection title="Contact Details">
            <InfoRow icon={Mail}    label="Email"            value={inq.email}/>
            <InfoRow icon={Phone}   label="Phone"            value={inq.phone}/>
            <InfoRow icon={MapPin}  label="Location"         value={inq.location}/>
            <InfoRow icon={Globe}   label="Lead Source"      value={inq.source}/>
            <InfoRow icon={MessageSquare} label="Preferred Contact" value={inq.pref}/>
          </DrawerSection>

          <DrawerSection title="Vehicle & Budget">
            <InfoRow icon={Car}      label="Vehicle" value={`${inq.vehicleYear} ${inq.vehicle}`}/>
            <InfoRow icon={DollarSign} label="Budget" value={inq.budget}/>
            <InfoRow icon={Tag}      label="Inquiry Type" value={inq.type}/>
          </DrawerSection>

          <DrawerSection title="Assignment">
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <Avi name={inq.agent} init={inq.agentIni} size={26}/>
              <div>
                <div style={{fontSize:12,fontWeight:600,color:T.text}}>{inq.agent}</div>
                <div style={{fontSize:10,color:T.muted}}>Sales Agent</div>
              </div>
            </div>
            <InfoRow icon={Clock} label="Last Contacted" value={inq.lastContact}/>
          </DrawerSection>

          {inq.notes && (
            <DrawerSection title="Notes">
              <div style={{fontSize:12,color:T.textSub,lineHeight:1.65,
                padding:"10px 12px",background:T.surface2,borderRadius:8,border:`1px solid ${T.border}`}}>
                {inq.notes}
              </div>
            </DrawerSection>
          )}

          <DrawerSection title="Activity Timeline">
            {inq.activity.map((item,i)=>(
              <div key={i} style={{display:"flex",gap:10,position:"relative"}}>
                {i < inq.activity.length-1 && (
                  <div style={{position:"absolute",left:11,top:24,bottom:0,width:1,background:T.border}}/>
                )}
                <ActivityIcon t={item.t}/>
                <div style={{paddingBottom:14}}>
                  <div style={{fontSize:12,color:T.text,lineHeight:1.4,marginBottom:2}}>{item.text}</div>
                  <div style={{fontSize:10,color:T.muted}}>{item.when} · {item.who}</div>
                </div>
              </div>
            ))}
          </DrawerSection>
        </div>

        {/* Drawer footer */}
        <div style={{padding:"14px 22px",borderTop:`1px solid ${T.border}`,
          display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,flexShrink:0}}>
          {ACTIONS.map((a,i)=>{
            const Icon = a.icon;
            return (
              <motion.button key={i} whileHover={{y:-1}} whileTap={{scale:0.97}}
                onClick={a.fn}
                style={{display:"flex",alignItems:"center",justifyContent:"center",gap:7,
                  padding:"9px 10px",borderRadius:9,border:`1px solid ${T.border}`,
                  background:T.surface2,cursor:"pointer",fontSize:12,fontWeight:600,
                  color:a.color,fontFamily:"inherit",transition:"background 0.15s"}}>
                <Icon size={13}/>{a.label}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}

// ─── TABLE ROW ────────────────────────────────────────────────────────────────
function InquiryRow({inq,isSelected,onClick}) {
  const { T } = useTheme();
  const [hov,setHov] = useState(false);
  const bg = hov||isSelected ? T.surface2 : "transparent";
  return (
    <tr onClick={()=>onClick(inq)}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{borderBottom:`1px solid ${T.border}`,background:bg,cursor:"pointer",transition:"background 0.14s"}}>
      <td style={{padding:"13px 14px 13px 20px",width:44}}>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          {inq.unread && <span style={{width:6,height:6,borderRadius:"50%",background:T.blue,flexShrink:0}}/>}
          <PriorityDot priority={inq.priority}/>
        </div>
      </td>
      <td style={{padding:"13px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <Avi name={inq.name} size={30}/>
          <div>
            <div style={{fontSize:13,fontWeight:600,color:T.text,whiteSpace:"nowrap"}}>{inq.name}</div>
            <div style={{fontSize:11,color:T.muted}}>{inq.email}</div>
          </div>
        </div>
      </td>
      <td style={{padding:"13px 14px"}}>
        <div style={{fontSize:12,color:T.text,fontWeight:500,whiteSpace:"nowrap"}}>{inq.vehicle}</div>
        <div style={{fontSize:11,color:T.muted}}>{inq.budget}</div>
      </td>
      <td style={{padding:"13px 14px"}}><TypeChip type={inq.type}/></td>
      <td style={{padding:"13px 14px"}}><StatusBadge status={inq.status}/></td>
      <td style={{padding:"13px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:7}}>
          <Avi name={inq.agent} init={inq.agentIni} size={20}/>
          <span style={{fontSize:11,color:T.textSub,whiteSpace:"nowrap"}}>{inq.agent}</span>
        </div>
      </td>
      <td style={{padding:"13px 14px"}}>
        <span style={{fontSize:11,color:T.muted}}>{inq.date}</span>
      </td>
      <td style={{padding:"13px 16px 13px 8px"}}>
        <div style={{width:26,height:26,borderRadius:6,border:`1px solid ${T.border}`,
          display:"flex",alignItems:"center",justifyContent:"center",color:T.muted}}>
          <ChevronRight size={12}/>
        </div>
      </td>
    </tr>
  );
}

// ─── MOBILE CARD ──────────────────────────────────────────────────────────────
function InquiryCard({inq,onClick}) {
  const { T } = useTheme();
  return (
    <motion.div whileHover={{y:-1,borderColor:T.borderHov}} whileTap={{scale:0.99}}
      onClick={()=>onClick(inq)}
      style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:12,padding:16,cursor:"pointer"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          {inq.unread && <span style={{width:6,height:6,borderRadius:"50%",background:T.blue,flexShrink:0,marginTop:14}}/>}
          <Avi name={inq.name} size={34}/>
          <div>
            <div style={{fontSize:13,fontWeight:600,color:T.text}}>{inq.name}</div>
            <div style={{fontSize:11,color:T.muted}}>{inq.email}</div>
          </div>
        </div>
        <StatusBadge status={inq.status}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 14px"}}>
        {[
          {l:"Vehicle", v:<span style={{fontSize:12,color:T.text,fontWeight:500}}>{inq.vehicle}</span>},
          {l:"Budget",  v:<span style={{fontSize:12,color:T.text,fontWeight:500}}>{inq.budget}</span>},
          {l:"Type",    v:<TypeChip type={inq.type}/>},
          {l:"Agent",   v:(
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <Avi name={inq.agent} init={inq.agentIni} size={16}/>
              <span style={{fontSize:11,color:T.textSub}}>{inq.agent}</span>
            </div>
          )},
        ].map(({l,v})=>(
          <div key={l}>
            <div style={{fontSize:10,color:T.muted,marginBottom:2}}>{l}</div>
            <div>{v}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({msg,type,onDismiss}) {
  const { T } = useTheme();
  useEffect(()=>{const t=setTimeout(onDismiss,3200);return()=>clearTimeout(t);},[onDismiss]);
  const c  = {success:T.green,info:T.blue,error:T.red}[type]||T.blue;
  const I  = {success:CheckCircle2,info:Bell,error:XCircle}[type]||Bell;
  return (
    <motion.div initial={{opacity:0,y:12,scale:0.96}} animate={{opacity:1,y:0,scale:1}}
      exit={{opacity:0,y:8,scale:0.96}}
      style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",
        background:T.surface,border:`1px solid ${c}44`,borderRadius:10,
        boxShadow:"0 8px 32px rgba(0,0,0,0.5)",minWidth:230,maxWidth:320}}>
      <I size={14} color={c}/>
      <span style={{fontSize:12,color:T.text,fontWeight:500,flex:1}}>{msg}</span>
      <button onClick={onDismiss} style={{background:"none",border:"none",cursor:"pointer",
        color:T.muted,display:"flex",padding:0}}><X size={11}/></button>
    </motion.div>
  );
}

// ─── HEADER BUTTON ────────────────────────────────────────────────────────────
function HdrBtn({icon:Icon,label,primary,onClick}) {
  const { T } = useTheme();
  return (
    <motion.button whileHover={{y:-1}} whileTap={{scale:0.97}} onClick={onClick}
      style={{display:"flex",alignItems:"center",gap:7,padding:"8px 14px",borderRadius:8,
        border:`1px solid ${primary?`${T.blue}55`:T.border}`,
        background:primary?T.blueDim:T.surface,
        cursor:"pointer",fontSize:12,fontWeight:600,
        color:primary?T.blue:T.textSub,fontFamily:"inherit"}}>
      <Icon size={13}/>{label}
    </motion.button>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function CustomerInquiries() {
  const { T } = useTheme();
  const [search,       setSearch]       = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter,   setTypeFilter]   = useState("All");
  const [sort,         setSort]         = useState("newest");
  const [selected,     setSelected]     = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [page,         setPage]         = useState(1);
  const [toast,        setToast]        = useState(null);
  const [mobile,       setMobile]       = useState(false);

  const PER = 8;

  useEffect(()=>{const t=setTimeout(()=>setLoading(false),1400);return()=>clearTimeout(t);},[]);
  useEffect(()=>{
    const fn=()=>setMobile(window.innerWidth<720);
    fn(); window.addEventListener("resize",fn);
    return()=>window.removeEventListener("resize",fn);
  },[]);

  const showToast = useCallback((msg,type="success")=>{
    setToast({msg,type,id:Date.now()});
  },[]);

  const filtered = INQUIRIES
    .filter(inq=>{
      const q=search.toLowerCase();
      const mq=!q||[inq.name,inq.email,inq.vehicle,inq.agent].some(v=>v.toLowerCase().includes(q));
      return mq&&(statusFilter==="All"||inq.status===statusFilter)&&(typeFilter==="All"||inq.type===typeFilter);
    })
    .sort((a,b)=>sort==="newest"?(b.date>a.date?1:-1):(a.date>b.date?1:-1));

  const paged      = filtered.slice((page-1)*PER, page*PER);
  const totalPages = Math.ceil(filtered.length/PER);
  const unread     = INQUIRIES.filter(i=>i.unread).length;

  const THCols = [
    {l:"",w:44},{l:"Customer"},{l:"Vehicle"},{l:"Type",w:110},
    {l:"Status",w:120},{l:"Agent"},{l:"Date",w:100},{l:"",w:46},
  ];

  return (
    <div style={{minHeight:"100vh",background:T.bg,
      fontFamily:"'DM Sans',-apple-system,BlinkMacSystemFont,sans-serif",color:T.text}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#2a2d3d;border-radius:4px}
        table{border-collapse:collapse;width:100%}
        button,input,select{font-family:inherit;cursor:pointer}
        @keyframes sk{0%,100%{opacity:.55}50%{opacity:.2}}
      `}</style>

      <div style={{maxWidth:1280,margin:"0 auto",padding:mobile?"20px 14px 56px":"32px 28px 72px"}}>

        {/* ── PAGE HEADER ── */}
        <motion.div initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} transition={{duration:0.26}}
          style={{marginBottom:26}}>
          <div style={{display:"flex",alignItems:mobile?"flex-start":"center",
            justifyContent:"space-between",gap:14,flexWrap:"wrap"}}>
            <div>
              <h1 style={{fontSize:mobile?21:25,fontWeight:700,letterSpacing:"-0.022em",
                color:T.text,marginBottom:7}}>Customer Inquiries</h1>
              <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                <span style={{fontSize:12,color:T.textSub}}>
                  <b style={{color:T.text,fontWeight:600}}>248</b> total inquiries
                </span>
                <span style={{width:1,height:10,background:T.border,display:"inline-block"}}/>
                <span style={{fontSize:12,color:T.blue,fontWeight:600}}>{unread} unread</span>
                <span style={{width:1,height:10,background:T.border,display:"inline-block"}}/>
                <span style={{fontSize:12,color:T.textSub}}>
                  Conversion&nbsp;<b style={{color:T.green,fontWeight:600}}>4.8%</b>
                </span>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <HdrBtn icon={Download}        label="Export"      onClick={()=>showToast("Export started","info")}/>
              <HdrBtn icon={SlidersHorizontal} label="Filters"   onClick={()=>showToast("Filters panel coming soon","info")}/>
              <HdrBtn icon={Plus}            label="New Inquiry" primary onClick={()=>showToast("New inquiry form opened","info")}/>
            </div>
          </div>
        </motion.div>

        {/* ── STAT CARDS ── */}
        <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.07}}
          style={{display:"flex",gap:12,marginBottom:22,flexWrap:"wrap"}}>
          {STATS.map((s,i)=>(
            <motion.div key={s.label} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}
              transition={{delay:0.07+i*0.05}} style={{flex:"1 1 150px",minWidth:0}}>
              <StatCard stat={s}/>
            </motion.div>
          ))}
        </motion.div>

        {/* ── TOOLBAR ── */}
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.18}}
          style={{background:T.surface,border:`1px solid ${T.border}`,
            borderRadius:12,padding:"12px 14px",marginBottom:10}}>
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            {/* Search */}
            <div style={{display:"flex",alignItems:"center",gap:8,background:T.surface2,
              border:`1px solid ${T.border}`,borderRadius:8,padding:"0 10px",height:34,
              flex:1,minWidth:150}}>
              <Search size={12} color={T.muted}/>
              <input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}
                placeholder="Search name, vehicle, agent…"
                style={{flex:1,border:"none",background:"transparent",outline:"none",
                  fontSize:12,color:T.text,minWidth:0}}/>
              {search && (
                <button onClick={()=>setSearch("")}
                  style={{background:"none",border:"none",color:T.muted,display:"flex",padding:0}}>
                  <X size={11}/>
                </button>
              )}
            </div>
            {/* Type filter */}
            <select value={typeFilter} onChange={e=>{setTypeFilter(e.target.value);setPage(1);}}
              style={{padding:"0 8px",height:34,borderRadius:8,border:`1px solid ${T.border}`,
                background:T.surface2,color:T.textSub,fontSize:12,outline:"none"}}>
              {TYPES.map(t=><option key={t} value={t}>{t==="All"?"All Types":t}</option>)}
            </select>
            {/* Sort */}
            <button onClick={()=>setSort(s=>s==="newest"?"oldest":"newest")}
              style={{display:"flex",alignItems:"center",gap:5,padding:"0 10px",height:34,
                borderRadius:8,border:`1px solid ${T.border}`,background:T.surface2,
                color:T.textSub,fontSize:12}}>
              {sort==="newest"?<ArrowDown size={11}/>:<ArrowUp size={11}/>}
              {sort==="newest"?"Newest":"Oldest"}
            </button>
            <span style={{fontSize:11,color:T.muted,marginLeft:"auto",whiteSpace:"nowrap"}}>
              {filtered.length} result{filtered.length!==1?"s":""}
            </span>
          </div>
          {/* Status pills */}
          <div style={{display:"flex",gap:5,marginTop:10,flexWrap:"wrap"}}>
            {STATUSES.map(s=>(
              <button key={s} onClick={()=>{setStatusFilter(s);setPage(1);}}
                style={{padding:"3px 10px",borderRadius:6,fontSize:11,fontWeight:600,
                  border:`1px solid ${statusFilter===s?"rgba(79,133,246,0.3)":T.border}`,
                  background:statusFilter===s?T.blueDim:"transparent",
                  color:statusFilter===s?T.blue:T.muted}}>
                {s}{s!=="All"&&` (${INQUIRIES.filter(i=>i.status===s).length})`}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── MAIN TABLE / CARD LIST ── */}
        <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.22}}
          style={{background:T.surface,border:`1px solid ${T.border}`,
            borderRadius:12,overflow:"hidden",marginBottom:14}}>

          {loading ? (
            /* Skeleton */
            <table>
              <thead>
                <tr style={{borderBottom:`1px solid ${T.border}`,background:T.surface2}}>
                  {THCols.map((h,i)=>(
                    <th key={i} style={{padding:"10px 14px",textAlign:"left",fontSize:10,
                      fontWeight:700,color:T.muted,letterSpacing:"0.1em",textTransform:"uppercase",
                      width:h.w,...(i===0?{paddingLeft:20}:{})}}>
                      {h.l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array(6).fill(0).map((_,i)=>(
                  <tr key={i} style={{borderBottom:`1px solid ${T.border}`}}>
                    <td style={{padding:"14px 20px"}}><div style={{width:20,height:6,borderRadius:3,background:T.surface2,animation:"sk 1.8s ease-in-out infinite"}}/></td>
                    <td style={{padding:"14px 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <div style={{width:30,height:30,borderRadius:"50%",background:T.surface2,flexShrink:0,animation:"sk 1.8s ease-in-out infinite"}}/>
                        <div>
                          <div style={{width:120,height:10,borderRadius:4,background:T.surface2,marginBottom:5,animation:"sk 1.8s ease-in-out infinite"}}/>
                          <div style={{width:160,height:8,borderRadius:4,background:T.surface2,animation:`sk 1.8s ease-in-out ${i*0.1}s infinite`}}/>
                        </div>
                      </div>
                    </td>
                    {[120,80,90,110,80].map((w,j)=>(
                      <td key={j} style={{padding:"14px 14px"}}>
                        <div style={{width:w,height:10,borderRadius:4,background:T.surface2,animation:`sk 1.8s ease-in-out ${i*0.1}s infinite`}}/>
                      </td>
                    ))}
                    <td style={{padding:"14px 16px"}}><div style={{width:26,height:26,borderRadius:6,background:T.surface2,animation:"sk 1.8s ease-in-out infinite"}}/></td>
                  </tr>
                ))}
              </tbody>
            </table>

          ) : filtered.length===0 ? (
            /* Empty state */
            <div style={{padding:"60px 24px",textAlign:"center"}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:T.surface2,
                display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
                <Inbox size={18} color={T.muted}/>
              </div>
              <div style={{fontSize:14,fontWeight:600,color:T.text,marginBottom:5}}>No inquiries found</div>
              <div style={{fontSize:12,color:T.muted}}>Adjust your search or filter criteria</div>
            </div>

          ) : mobile ? (
            /* Mobile cards */
            <div style={{padding:12,display:"flex",flexDirection:"column",gap:10}}>
              {paged.map((inq,i)=>(
                <motion.div key={inq.id} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}}
                  transition={{delay:i*0.04}}>
                  <InquiryCard inq={inq} onClick={setSelected}/>
                </motion.div>
              ))}
            </div>

          ) : (
            /* Desktop table */
            <div style={{overflowX:"auto"}}>
              <table>
                <thead>
                  <tr style={{borderBottom:`1px solid ${T.border}`,background:T.surface2}}>
                    {THCols.map((h,i)=>(
                      <th key={i} style={{padding:"10px 14px",textAlign:"left",fontSize:10,
                        fontWeight:700,color:T.muted,letterSpacing:"0.1em",textTransform:"uppercase",
                        width:h.w,whiteSpace:"nowrap",...(i===0?{paddingLeft:20}:{})}}>
                        {h.l}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paged.map(inq=>(
                    <InquiryRow key={inq.id} inq={inq}
                      isSelected={selected?.id===inq.id} onClick={setSelected}/>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* ── PAGINATION ── */}
        {!loading && filtered.length>PER && (
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <span style={{fontSize:12,color:T.muted}}>
              {(page-1)*PER+1}–{Math.min(page*PER,filtered.length)} of {filtered.length}
            </span>
            <div style={{display:"flex",gap:5}}>
              <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}
                style={{width:30,height:30,borderRadius:7,border:`1px solid ${T.border}`,
                  background:"transparent",color:page===1?T.muted:T.textSub,
                  opacity:page===1?0.4:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <ChevronLeft size={12}/>
              </button>
              {Array.from({length:Math.min(totalPages,7)},(_,i)=>i+1).map(p=>(
                <button key={p} onClick={()=>setPage(p)}
                  style={{width:30,height:30,borderRadius:7,fontSize:12,fontWeight:600,
                    border:`1px solid ${page===p?"rgba(79,133,246,0.3)":T.border}`,
                    background:page===p?T.blueDim:"transparent",
                    color:page===p?T.blue:T.muted}}>
                  {p}
                </button>
              ))}
              <button disabled={page===totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))}
                style={{width:30,height:30,borderRadius:7,border:`1px solid ${T.border}`,
                  background:"transparent",color:page===totalPages?T.muted:T.textSub,
                  opacity:page===totalPages?0.4:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <ChevronRight size={12}/>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── DETAIL DRAWER ── */}
      <AnimatePresence>
        {selected && (
          <DetailDrawer inq={selected} onClose={()=>setSelected(null)} onToast={showToast}/>
        )}
      </AnimatePresence>

      {/* ── TOAST ── */}
      <div style={{position:"fixed",bottom:22,right:22,zIndex:200}}>
        <AnimatePresence>
          {toast && (
            <Toast key={toast.id} msg={toast.msg} type={toast.type} onDismiss={()=>setToast(null)}/>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}