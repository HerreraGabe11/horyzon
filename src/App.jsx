import { useState, useEffect } from "react";

// ── DATA ──
const RENTAL_PROVIDERS = ["Airbnb", "Vrbo", "Booking.com", "Furnished Finder", "Direct Booking", "Other"];
const PROVIDER_COLORS = { Airbnb: "#FF5A5F", Vrbo: "#3B5998", "Booking.com": "#003580", "Furnished Finder": "#2EAD6D", "Direct Booking": "#C9A96E", Other: "#8A8580" };

const INITIAL_PROPERTIES = [
  { id: 1, name: "Lakeside Retreat", address: "142 Lakeshore Dr", city: "Tahoe City", state: "CA", type: "Vacation Home", owner: "Margaret Chen", status: "Active", rent: 4200, image: "🏡", tenant: null, provider: null },
  { id: 2, name: "Downtown Loft #4B", address: "88 Main St, Unit 4B", city: "Austin", state: "TX", type: "Long-Term Rental", owner: "David Okafor", status: "Active", rent: 2800, image: "🏢",
    tenant: { name: "Rachel Simmons", phone: "(512) 555-0199", email: "rachel.simmons@email.com", leaseStart: "2025-06-01", leaseEnd: "2026-05-31", deposit: 2800, notes: "Has one small dog (approved). Autopay set up.", leaseFile: "simmons_lease_2025.pdf" }, provider: null },
  { id: 3, name: "Coastal Villa", address: "7 Ocean Blvd", city: "Malibu", state: "CA", type: "Short-Term Rental", owner: "Sarah Whitfield", status: "Active", rent: 8500, image: "🏖️",
    tenant: null, provider: { platform: "Airbnb", listingUrl: "airbnb.com/rooms/4821957", avgNightly: 425, occupancyRate: 78, superhost: true, notes: "Also cross-listed on Vrbo" } },
  { id: 4, name: "Mountain Cabin", address: "331 Pine Ridge Rd", city: "Aspen", state: "CO", type: "Vacation Home", owner: "James Nakamura", status: "Maintenance", rent: 5100, image: "🏔️", tenant: null, provider: null },
  { id: 5, name: "Hillcrest Bungalow", address: "900 Crestwood Ln", city: "Denver", state: "CO", type: "Long-Term Rental", owner: "Lisa Ferraro", status: "Active", rent: 3200, image: "🏠",
    tenant: { name: "Marcus & Tanya Webb", phone: "(303) 555-0247", email: "webbfamily@email.com", leaseStart: "2025-09-01", leaseEnd: "2026-08-31", deposit: 4800, notes: "Family of 4. Renewed once already.", leaseFile: "webb_lease_renewal_2025.pdf" }, provider: null },
  { id: 6, name: "Bayview Penthouse", address: "1 Harbor Point", city: "San Francisco", state: "CA", type: "Short-Term Rental", owner: "Tom Blanchard", status: "Active", rent: 12000, image: "🌉",
    tenant: null, provider: { platform: "Vrbo", listingUrl: "vrbo.com/2847193", avgNightly: 680, occupancyRate: 65, superhost: false, notes: "Premium luxury listing. Min 3-night stay." } },
];

const INITIAL_WORK_ORDERS = [
  { id: 1001, propertyId: 1, title: "Leaking kitchen faucet", priority: "Medium", status: "In Progress", vendorId: 1, created: "2026-02-10", description: "Persistent drip from kitchen sink faucet. Owner reported water staining.", cost: 350 },
  { id: 1002, propertyId: 4, title: "HVAC annual inspection", priority: "Low", status: "Scheduled", vendorId: 2, created: "2026-02-08", description: "Routine annual heating system check before spring season.", cost: 200 },
  { id: 1003, propertyId: 3, title: "Broken window lock — master bedroom", priority: "High", status: "Open", vendorId: null, created: "2026-02-13", description: "Security concern: window lock on master bedroom is non-functional.", cost: null },
  { id: 1004, propertyId: 2, title: "Repaint hallway walls", priority: "Low", status: "Completed", vendorId: 3, created: "2026-01-20", description: "Scuff marks and general wear. Full repaint of hallway and entryway.", cost: 900 },
  { id: 1005, propertyId: 6, title: "Elevator maintenance", priority: "High", status: "Open", vendorId: null, created: "2026-02-14", description: "Building elevator intermittent failure. Needs urgent inspection.", cost: null },
];

const INITIAL_VENDORS = [
  { id: 1, name: "FlowFix Plumbing", specialty: "Plumbing", phone: "(512) 555-0147", email: "service@flowfix.com", rating: 4.8, jobs: 12, city: "Austin", state: "TX" },
  { id: 2, name: "Summit HVAC Solutions", specialty: "HVAC", phone: "(970) 555-0293", email: "book@summithvac.com", rating: 4.6, jobs: 8, city: "Aspen", state: "CO" },
  { id: 3, name: "ColorCraft Painters", specialty: "Painting", phone: "(512) 555-0381", email: "quotes@colorcraft.com", rating: 4.9, jobs: 5, city: "Austin", state: "TX" },
  { id: 4, name: "Guardian Locks & Security", specialty: "Security", phone: "(310) 555-0422", email: "info@guardianlocks.com", rating: 4.7, jobs: 3, city: "Malibu", state: "CA" },
  { id: 5, name: "Bay Area Electric", specialty: "Electrical", phone: "(415) 555-0588", email: "hello@bayareaelectric.com", rating: 4.5, jobs: 6, city: "San Francisco", state: "CA" },
  { id: 6, name: "Mile High Roofing", specialty: "Roofing", phone: "(303) 555-0712", email: "info@milehighroofing.com", rating: 4.4, jobs: 4, city: "Denver", state: "CO" },
];

const INITIAL_RECEIPTS = [
  { id: 1, workOrderId: 1004, vendorId: 3, propertyId: 2, amount: 900, date: "2026-01-28", description: "Hallway repaint — labor + materials", fileName: "colorcraft_inv_2841.pdf" },
  { id: 2, workOrderId: 1001, vendorId: 1, propertyId: 1, amount: 175, date: "2026-02-11", description: "Faucet repair — partial deposit", fileName: "flowfix_deposit_receipt.pdf" },
];

// ── THEME ──
const T = {
  bg: "#0A0A0A", bgCard: "#141414", bgCardHover: "#1A1A1A", bgInput: "#1C1C1C",
  border: "#2A2A2A", text: "#F5F0EB", textMuted: "#8A8580", textDim: "#5A5550",
  accent: "#C9A96E", green: "#6ECF97", red: "#E05555", orange: "#E0A845", blue: "#7B8FE0", purple: "#A07BE0",
};

const fmtCurrency = (n) => n != null ? `$${Number(n).toLocaleString()}` : "—";
const priorityColor = { High: T.red, Medium: T.orange, Low: T.green };
const statusColor = { Open: T.blue, "In Progress": T.orange, Scheduled: T.purple, Completed: T.green, Maintenance: T.orange, Active: T.green };
const typeColors = { "Vacation Home": T.purple, "Short-Term Rental": T.orange, "Long-Term Rental": T.blue };

const groupByStateCity = (items) => {
  const map = {};
  items.forEach(item => {
    if (!map[item.state]) map[item.state] = {};
    if (!map[item.state][item.city]) map[item.state][item.city] = [];
    map[item.state][item.city].push(item);
  });
  return Object.keys(map).sort().map(state => ({
    state,
    cities: Object.keys(map[state]).sort().map(city => ({ city, items: map[state][city] })),
  }));
};

// ── Responsive Hook ──
const useIsMobile = () => {
  const [m, setM] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return m;
};

// ── Decorative Star ──
const Star = ({ size = 14, color = T.accent }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
  </svg>
);

const Badge = ({ text, colorMap }) => {
  const c = colorMap?.[text] || T.textMuted;
  return (
    <span style={{ display: "inline-block", padding: "3px 9px", borderRadius: 4, fontSize: 9, fontWeight: 700,
      letterSpacing: "1px", textTransform: "uppercase", background: c + "18", color: c, border: `1px solid ${c}30`, whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
};

// ── Reusable UI ──
const Card = ({ children, style, onClick, hover }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={onClick}
      style={{ background: hovered && hover ? T.bgCardHover : T.bgCard, borderRadius: 8, border: `1px solid ${T.border}`,
        padding: 18, transition: "all .25s ease", cursor: onClick ? "pointer" : "default",
        transform: hovered && hover ? "translateY(-1px)" : "none",
        boxShadow: hovered && hover ? "0 8px 32px rgba(0,0,0,.4)" : "none", ...style }}>
      {children}
    </div>
  );
};

const Modal = ({ open, onClose, title, children, mob }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: mob ? "flex-end" : "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.7)", backdropFilter: "blur(6px)" }} />
      <div onClick={e => e.stopPropagation()}
        style={{ position: "relative", background: T.bgCard, padding: mob ? "24px 20px 32px" : 32,
          width: mob ? "100%" : 560, maxWidth: "100vw",
          maxHeight: mob ? "92vh" : "88vh", overflow: "auto",
          borderRadius: mob ? "18px 18px 0 0" : 12,
          border: `1px solid ${T.border}`, borderBottom: mob ? "none" : `1px solid ${T.border}`,
          boxShadow: "0 -8px 40px rgba(0,0,0,.4)", animation: mob ? "sheetUp .3s ease" : "modalIn .25s ease" }}>
        {mob && <div style={{ width: 36, height: 4, borderRadius: 2, background: T.border, margin: "0 auto 16px" }} />}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Star size={11} />
            <h2 style={{ margin: 0, fontSize: mob ? 16 : 18, fontWeight: 700, color: T.text, letterSpacing: ".5px", textTransform: "uppercase" }}>{title}</h2>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: T.textMuted, padding: 8, minWidth: 44, minHeight: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Input = ({ label, mob, ...props }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: T.textMuted, marginBottom: 5, letterSpacing: "1.2px", textTransform: "uppercase" }}>{label}</label>
    <input {...props} style={{ width: "100%", padding: mob ? "12px 14px" : "10px 14px", borderRadius: 6, border: `1px solid ${T.border}`, fontSize: mob ? 16 : 14,
      fontFamily: "inherit", background: T.bgInput, color: T.text, outline: "none", boxSizing: "border-box", transition: "border .2s", WebkitAppearance: "none", ...props.style }}
      onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} />
  </div>
);

const Select = ({ label, options, mob, ...props }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: T.textMuted, marginBottom: 5, letterSpacing: "1.2px", textTransform: "uppercase" }}>{label}</label>
    <select {...props} style={{ width: "100%", padding: mob ? "12px 14px" : "10px 14px", borderRadius: 6, border: `1px solid ${T.border}`, fontSize: mob ? 16 : 14,
      fontFamily: "inherit", background: T.bgInput, color: T.text, outline: "none", boxSizing: "border-box", WebkitAppearance: "none" }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Textarea = ({ label, mob, ...props }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: T.textMuted, marginBottom: 5, letterSpacing: "1.2px", textTransform: "uppercase" }}>{label}</label>
    <textarea {...props} rows={3} style={{ width: "100%", padding: mob ? "12px 14px" : "10px 14px", borderRadius: 6, border: `1px solid ${T.border}`, fontSize: mob ? 16 : 14,
      fontFamily: "inherit", background: T.bgInput, color: T.text, outline: "none", boxSizing: "border-box", resize: "vertical" }} />
  </div>
);

const Btn = ({ children, primary, small, full, ...props }) => (
  <button {...props} style={{ padding: small ? "6px 14px" : "12px 24px", borderRadius: 6, fontSize: small ? 11 : 13,
    fontWeight: 700, fontFamily: "inherit", cursor: "pointer", transition: "all .2s", letterSpacing: "1px", textTransform: "uppercase",
    border: primary ? "none" : `1px solid ${T.border}`, width: full ? "100%" : "auto",
    background: primary ? `linear-gradient(135deg, ${T.accent}, #B8944E)` : "transparent",
    color: primary ? "#0A0A0A" : T.textMuted, minHeight: 44, ...props.style }}>
    {children}
  </button>
);

const EmptyState = ({ icon, title, sub }) => (
  <div style={{ textAlign: "center", padding: "48px 24px", color: T.textDim }}>
    <div style={{ fontSize: 48, marginBottom: 12, opacity: .5 }}>{icon}</div>
    <div style={{ fontSize: 14, fontWeight: 700, color: T.textMuted }}>{title}</div>
    <div style={{ fontSize: 12, marginTop: 6 }}>{sub}</div>
  </div>
);

// ── Page Header ──
const PageHeader = ({ tag, title, sub, action, mob }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: mob ? "flex-start" : "flex-end", marginBottom: mob ? 20 : 32, flexDirection: mob ? "column" : "row", gap: mob ? 14 : 0 }}>
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <Star size={10} />
        <span style={{ fontSize: 10, fontWeight: 700, color: T.accent, letterSpacing: "2px", textTransform: "uppercase" }}>{tag}</span>
      </div>
      <h1 style={{ margin: 0, fontSize: mob ? 26 : 32, fontWeight: 800, color: T.text, letterSpacing: "-.5px" }}>{title}</h1>
      {sub && <p style={{ margin: "3px 0 0", color: T.textDim, fontSize: 13 }}>{sub}</p>}
    </div>
    {action && <div style={{ width: mob ? "100%" : "auto" }}>{action}</div>}
  </div>
);

// ── State/City Grouped View ──
const GroupedView = ({ grouped, renderCard, mob }) => (
  <>
    {grouped.map(sg => (
      <div key={sg.state}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "28px 0 6px" }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: T.text, letterSpacing: "1px" }}>{sg.state}</span>
          <div style={{ flex: 1, height: 1, background: T.border }} />
        </div>
        {sg.cities.map(cg => (
          <div key={cg.city}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "14px 0 10px", paddingLeft: 4 }}>
              <Star size={7} color={T.textDim} />
              <span style={{ fontSize: 11, fontWeight: 700, color: T.textMuted, letterSpacing: "1.5px", textTransform: "uppercase" }}>{cg.city}</span>
              <span style={{ fontSize: 10, color: T.textDim }}>({cg.items.length})</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(auto-fill, minmax(300px, 1fr))", gap: 10, paddingLeft: mob ? 0 : 4 }}>
              {cg.items.map(renderCard)}
            </div>
          </div>
        ))}
      </div>
    ))}
  </>
);

// ══════════════════════════════
// MAIN APP
// ══════════════════════════════
export default function PropertyManager() {
  const mob = useIsMobile();
  const [page, setPage] = useState("dashboard");
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [workOrders, setWorkOrders] = useState(INITIAL_WORK_ORDERS);
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);
  const [modal, setModal] = useState(null);
  const [detailId, setDetailId] = useState(null);

  const nextId = (arr) => Math.max(...arr.map(i => i.id), 0) + 1;

  const navItems = [
    { key: "dashboard", label: "Home", icon: "◐" },
    { key: "properties", label: "Properties", icon: "⌂" },
    { key: "workorders", label: "Orders", icon: "⚙" },
    { key: "vendors", label: "Vendors", icon: "⊞" },
    { key: "receipts", label: "Receipts", icon: "⊟" },
  ];

  // ══════════════════════════════
  // DASHBOARD
  // ══════════════════════════════
  const Dashboard = () => {
    const activeProps = properties.filter(p => p.status === "Active").length;
    const openWOs = workOrders.filter(w => w.status !== "Completed").length;
    const totalExpenses = receipts.reduce((s, r) => s + r.amount, 0);
    const totalRent = properties.reduce((s, p) => s + (p.rent || 0), 0);

    return (
      <div>
        <PageHeader tag="Overview" title="Dashboard" mob={mob}
          action={<Btn primary full={mob} onClick={() => setModal("addWorkOrder")}>+ New Work Order</Btn>} />

        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)", gap: mob ? 10 : 14, marginBottom: mob ? 20 : 32 }}>
          {[
            { label: "Properties", value: properties.length, sub: `${activeProps} active`, color: T.accent },
            { label: "Open Orders", value: openWOs, sub: `${workOrders.filter(w => w.priority === "High" && w.status !== "Completed").length} high priority`, color: T.red },
            { label: "Revenue", value: fmtCurrency(totalRent), sub: "Monthly total", color: T.green },
            { label: "Expenses", value: fmtCurrency(totalExpenses), sub: `${receipts.length} receipts`, color: T.orange },
          ].map((s, i) => (
            <Card key={i} style={{ padding: mob ? 14 : 18 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: T.textMuted, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: mob ? 22 : 30, fontWeight: 800, color: s.color, letterSpacing: "-1px" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: T.textDim, marginTop: 4 }}>{s.sub}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 14 }}>
          <Card style={{ padding: mob ? 16 : 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Star size={9} />
              <h3 style={{ margin: 0, fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Recent Work Orders</h3>
            </div>
            {workOrders.slice(0, mob ? 4 : 5).map(wo => (
              <div key={wo.id} onClick={() => { setPage("workorders"); setDetailId(wo.id); }}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer", gap: 8, minHeight: 44 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{wo.title}</div>
                  <div style={{ fontSize: 11, color: T.textDim, marginTop: 2 }}>{properties.find(p => p.id === wo.propertyId)?.name}</div>
                </div>
                <div style={{ display: "flex", gap: 4, flexShrink: 0 }}><Badge text={wo.priority} colorMap={priorityColor} />{!mob && <Badge text={wo.status} colorMap={statusColor} />}</div>
              </div>
            ))}
          </Card>
          <Card style={{ padding: mob ? 16 : 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Star size={9} />
              <h3 style={{ margin: 0, fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Properties</h3>
            </div>
            {properties.map(p => (
              <div key={p.id} onClick={() => { setPage("properties"); setDetailId(p.id); }}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer", minHeight: 44 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 18 }}>{p.image}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: T.textDim }}>
                      {p.city}, {p.state}
                      {p.type === "Long-Term Rental" && p.tenant ? ` · ${p.tenant.name}` : ""}
                      {p.type === "Short-Term Rental" && p.provider ? ` · ${p.provider.platform}` : ""}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: T.accent, flexShrink: 0 }}>{fmtCurrency(p.rent)}</div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    );
  };

  // ══════════════════════════════
  // PROPERTIES
  // ══════════════════════════════
  const Properties = () => {
    const detail = detailId ? properties.find(p => p.id === detailId) : null;

    if (detail) {
      const propWOs = workOrders.filter(w => w.propertyId === detail.id);
      const propReceipts = receipts.filter(r => r.propertyId === detail.id);
      const isLTR = detail.type === "Long-Term Rental";
      const isSTR = detail.type === "Short-Term Rental";

      const InfoRow = ({ label, value, href, color }) => (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: `1px solid ${T.border}`, minHeight: 38 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px" }}>{label}</span>
          {href ? <a href={href} style={{ fontSize: 13, fontWeight: 600, color: color || T.accent, textDecoration: "none" }}>{value}</a>
            : <span style={{ fontSize: 13, fontWeight: 600, color: color || T.text }}>{value}</span>}
        </div>
      );

      // Tenant Card for Long-Term Rentals
      const TenantCard = () => {
        const t = detail.tenant;
        if (!t) return (
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Star size={9} />
              <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Tenant</span>
            </div>
            <div style={{ textAlign: "center", padding: "20px 0", color: T.textDim }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>👤</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.textMuted }}>No tenant assigned</div>
              <Btn small style={{ marginTop: 12 }} onClick={() => setModal("editTenant")}>+ Add Tenant</Btn>
            </div>
          </Card>
        );

        const leaseEnd = new Date(t.leaseEnd);
        const now = new Date();
        const daysLeft = Math.ceil((leaseEnd - now) / (1000 * 60 * 60 * 24));
        const leaseStatus = daysLeft < 0 ? "Expired" : daysLeft < 60 ? "Expiring Soon" : "Active";
        const leaseColor = daysLeft < 0 ? T.red : daysLeft < 60 ? T.orange : T.green;

        return (
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Star size={9} />
                <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Tenant</span>
              </div>
              <Btn small onClick={() => setModal("editTenant")}>Edit</Btn>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, padding: 14, background: T.bgInput, borderRadius: 8, border: `1px solid ${T.border}` }}>
              <div style={{ width: 42, height: 42, borderRadius: 21, background: T.accent + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👤</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{t.name}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                  <Badge text={leaseStatus} colorMap={{ Active: T.green, "Expiring Soon": T.orange, Expired: T.red }} />
                  {daysLeft > 0 && <span style={{ fontSize: 10, color: T.textDim, alignSelf: "center" }}>{daysLeft} days left</span>}
                </div>
              </div>
            </div>
            <InfoRow label="Phone" value={t.phone} href={`tel:${t.phone}`} />
            <InfoRow label="Email" value={t.email} href={`mailto:${t.email}`} />
            <InfoRow label="Lease Start" value={t.leaseStart} />
            <InfoRow label="Lease End" value={t.leaseEnd} color={leaseColor} />
            <InfoRow label="Security Deposit" value={fmtCurrency(t.deposit)} color={T.accent} />
            {/* Lease File */}
            <div style={{ marginTop: 12, padding: 14, background: T.bgInput, borderRadius: 8, border: `1px solid ${T.border}` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>Lease Document</div>
              {t.leaseFile ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 6, background: T.accent + "15", border: `1px solid ${T.accent}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📄</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.leaseFile}</div>
                      <div style={{ fontSize: 10, color: T.textDim, marginTop: 1 }}>Uploaded lease agreement</div>
                    </div>
                  </div>
                  <Btn small style={{ flexShrink: 0 }} onClick={(e) => { e.stopPropagation(); }}>View</Btn>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: T.textDim }}>No lease file uploaded</span>
                  <Btn small onClick={() => setModal("editTenant")}>Upload</Btn>
                </div>
              )}
            </div>
            {t.notes && <div style={{ marginTop: 12, padding: 12, background: T.bgInput, borderRadius: 6, border: `1px solid ${T.border}`, fontSize: 12, color: T.textMuted, lineHeight: 1.5 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px" }}>Notes</span><br />{t.notes}
            </div>}
          </Card>
        );
      };

      // Provider Card for Short-Term Rentals
      const ProviderCard = () => {
        const pr = detail.provider;
        if (!pr) return (
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Star size={9} />
              <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Booking Provider</span>
            </div>
            <div style={{ textAlign: "center", padding: "20px 0", color: T.textDim }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>🏠</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.textMuted }}>No provider linked</div>
              <Btn small style={{ marginTop: 12 }} onClick={() => setModal("editProvider")}>+ Add Provider</Btn>
            </div>
          </Card>
        );

        const pColor = PROVIDER_COLORS[pr.platform] || T.textMuted;

        return (
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Star size={9} />
                <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Booking Provider</span>
              </div>
              <Btn small onClick={() => setModal("editProvider")}>Edit</Btn>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, padding: 14, background: T.bgInput, borderRadius: 8, border: `1px solid ${T.border}` }}>
              <div style={{ padding: "6px 12px", borderRadius: 6, background: pColor + "20", border: `1px solid ${pColor}30`, fontSize: 14, fontWeight: 800, color: pColor, letterSpacing: ".5px" }}>{pr.platform}</div>
              {pr.superhost && <div style={{ padding: "4px 8px", borderRadius: 4, background: T.accent + "18", fontSize: 10, fontWeight: 700, color: T.accent, letterSpacing: "1px", textTransform: "uppercase" }}>★ Superhost</div>}
            </div>
            <InfoRow label="Avg. Nightly Rate" value={fmtCurrency(pr.avgNightly)} color={T.green} />
            <InfoRow label="Occupancy Rate" value={`${pr.occupancyRate}%`} color={pr.occupancyRate >= 70 ? T.green : pr.occupancyRate >= 50 ? T.orange : T.red} />
            {pr.listingUrl && <InfoRow label="Listing" value={pr.listingUrl} href={pr.listingUrl.startsWith("http") ? pr.listingUrl : `https://${pr.listingUrl}`} />}
            {pr.notes && <div style={{ marginTop: 12, padding: 12, background: T.bgInput, borderRadius: 6, border: `1px solid ${T.border}`, fontSize: 12, color: T.textMuted, lineHeight: 1.5 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px" }}>Notes</span><br />{pr.notes}
            </div>}
          </Card>
        );
      };

      return (
        <div>
          <button onClick={() => setDetailId(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: T.accent, fontWeight: 700, fontFamily: "inherit", padding: "8px 0", marginBottom: 12, letterSpacing: ".5px", minHeight: 44 }}>← ALL PROPERTIES</button>
          <div style={{ display: "flex", flexDirection: mob ? "column" : "row", gap: 14 }}>
            <div style={{ flex: 2, display: "flex", flexDirection: "column", gap: 14 }}>
              <Card>
                <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20, flexWrap: mob ? "wrap" : "nowrap" }}>
                  <div style={{ fontSize: 40, width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", background: T.bgInput, borderRadius: 8, border: `1px solid ${T.border}` }}>{detail.image}</div>
                  <div style={{ minWidth: 0 }}>
                    <h1 style={{ margin: 0, fontSize: mob ? 20 : 24, fontWeight: 800, color: T.text }}>{detail.name}</h1>
                    <div style={{ color: T.textMuted, fontSize: 13, marginTop: 3 }}>{detail.address}, {detail.city}, {detail.state}</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}><Badge text={detail.type} colorMap={typeColors} /><Badge text={detail.status} colorMap={statusColor} /></div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
                  {[{ l: "Owner", v: detail.owner, c: T.text }, { l: "Monthly Rent", v: fmtCurrency(detail.rent), c: T.green }, { l: "Total Expenses", v: fmtCurrency(propReceipts.reduce((s, r) => s + r.amount, 0)), c: T.red }].map((b, i) => (
                    <div key={i} style={{ padding: 14, background: T.bgInput, borderRadius: 6, border: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px" }}>{b.l}</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: b.c }}>{b.v}</div>
                    </div>
                  ))}
                </div>
              </Card>
              {/* Tenant or Provider card below property info on desktop */}
              {!mob && isLTR && <TenantCard />}
              {!mob && isSTR && <ProviderCard />}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Tenant or Provider card in right column on mobile */}
              {mob && isLTR && <TenantCard />}
              {mob && isSTR && <ProviderCard />}
              <Card>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <Star size={9} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Work Orders ({propWOs.length})</span>
                </div>
                {propWOs.length === 0 ? <div style={{ color: T.textDim, fontSize: 13 }}>No work orders</div> : propWOs.map(wo => (
                  <div key={wo.id} style={{ padding: "10px 0", borderBottom: `1px solid ${T.border}`, minHeight: 44, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{wo.title}</div>
                    <Badge text={wo.status} colorMap={statusColor} />
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div>
        <PageHeader tag="Portfolio" title="Properties" sub={`${properties.length} properties under management`} mob={mob}
          action={<Btn primary full={mob} onClick={() => setModal("addProperty")}>+ Add Property</Btn>} />
        <GroupedView mob={mob} grouped={groupByStateCity(properties)} renderCard={p => (
          <Card key={p.id} hover onClick={() => setDetailId(p.id)}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ fontSize: 28, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", background: T.bgInput, borderRadius: 6, flexShrink: 0, border: `1px solid ${T.border}` }}>{p.image}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{p.name}</div>
                <div style={{ fontSize: 11, color: T.textDim, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.address}</div>
                <div style={{ display: "flex", gap: 5, marginTop: 8, flexWrap: "wrap" }}>
                  <Badge text={p.type} colorMap={typeColors} /><Badge text={p.status} colorMap={statusColor} />
                  {p.type === "Short-Term Rental" && p.provider && (
                    <span style={{ display: "inline-block", padding: "3px 8px", borderRadius: 4, fontSize: 9, fontWeight: 700, letterSpacing: ".5px",
                      background: (PROVIDER_COLORS[p.provider.platform] || T.textMuted) + "18", color: PROVIDER_COLORS[p.provider.platform] || T.textMuted,
                      border: `1px solid ${(PROVIDER_COLORS[p.provider.platform] || T.textMuted)}30` }}>{p.provider.platform}</span>
                  )}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
              <div>
                <span style={{ fontSize: 10, color: T.textDim, letterSpacing: ".5px", textTransform: "uppercase" }}>
                  {p.type === "Long-Term Rental" ? "Tenant" : "Owner"}
                </span><br />
                <span style={{ fontSize: 13, fontWeight: 600, color: T.textMuted }}>
                  {p.type === "Long-Term Rental" ? (p.tenant?.name || "Vacant") : p.owner}
                </span>
              </div>
              <div style={{ textAlign: "right" }}><span style={{ fontSize: 10, color: T.textDim, letterSpacing: ".5px", textTransform: "uppercase" }}>Rent</span><br /><span style={{ fontSize: 16, fontWeight: 800, color: T.accent }}>{fmtCurrency(p.rent)}</span></div>
            </div>
          </Card>
        )} />
      </div>
    );
  };

  // ══════════════════════════════
  // WORK ORDERS
  // ══════════════════════════════
  const WorkOrders = () => {
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? workOrders : workOrders.filter(w => w.status === filter);
    const detail = detailId ? workOrders.find(w => w.id === detailId) : null;

    if (detail) {
      const prop = properties.find(p => p.id === detail.propertyId);
      const vendor = vendors.find(v => v.id === detail.vendorId);
      return (
        <div>
          <button onClick={() => setDetailId(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: T.accent, fontWeight: 700, fontFamily: "inherit", padding: "8px 0", marginBottom: 12, letterSpacing: ".5px", minHeight: 44 }}>← ALL WORK ORDERS</button>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{ margin: 0, fontSize: mob ? 18 : 22, fontWeight: 800, color: T.text }}>{detail.title}</h2>
                <div style={{ color: T.textDim, fontSize: 12, marginTop: 4 }}>WO #{detail.id} · {detail.created}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}><Badge text={detail.priority} colorMap={priorityColor} /><Badge text={detail.status} colorMap={statusColor} /></div>
            </div>
            <p style={{ color: T.textMuted, lineHeight: 1.7, margin: "0 0 18px", fontSize: 14 }}>{detail.description}</p>
            <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[{ l: "Property", v: prop ? `${prop.name} — ${prop.city}, ${prop.state}` : "—" }, { l: "Vendor", v: vendor?.name || "Unassigned" }, { l: "Est. Cost", v: fmtCurrency(detail.cost) }].map((b, i) => (
                <div key={i} style={{ padding: 14, background: T.bgInput, borderRadius: 6, border: `1px solid ${T.border}`, display: mob ? "flex" : "block", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1px" }}>{b.l}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.text, marginTop: mob ? 0 : 6 }}>{b.v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexDirection: mob ? "column" : "row" }}>
              {detail.status !== "Completed" && <Btn primary full={mob} onClick={() => {
                setWorkOrders(prev => prev.map(w => w.id === detail.id ? { ...w, status: w.status === "Open" || w.status === "Scheduled" ? "In Progress" : "Completed" } : w));
              }}>{detail.status === "Open" || detail.status === "Scheduled" ? "Start Work" : "Mark Complete"}</Btn>}
              <Btn full={mob} onClick={() => setModal("addReceipt")}>Attach Receipt</Btn>
            </div>
          </Card>
        </div>
      );
    }

    const statuses = ["All", "Open", "Scheduled", "In Progress", "Completed"];
    return (
      <div>
        <PageHeader tag="Maintenance" title="Work Orders" sub={`${workOrders.filter(w => w.status !== "Completed").length} open · ${workOrders.length} total`} mob={mob}
          action={<Btn primary full={mob} onClick={() => setModal("addWorkOrder")}>+ New Work Order</Btn>} />
        <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", WebkitOverflowScrolling: "touch", paddingBottom: 4 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "8px 14px", borderRadius: 4, border: `1px solid ${filter === s ? T.accent : T.border}`,
                background: filter === s ? T.accent + "15" : "transparent", color: filter === s ? T.accent : T.textDim,
                fontSize: 11, fontWeight: 700, fontFamily: "inherit", cursor: "pointer", letterSpacing: ".8px", textTransform: "uppercase",
                whiteSpace: "nowrap", flexShrink: 0, minHeight: 40 }}>{s}</button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.length === 0 ? <EmptyState icon="⚙" title="No work orders" sub="Create one to get started" /> : filtered.map(wo => {
            const prop = properties.find(p => p.id === wo.propertyId);
            const vendor = vendors.find(v => v.id === wo.vendorId);
            return (
              <Card key={wo.id} hover onClick={() => setDetailId(wo.id)} style={{ padding: mob ? 14 : 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", flex: 1, minWidth: 0 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 6, background: (priorityColor[wo.priority]) + "18", display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 15, fontWeight: 800, color: priorityColor[wo.priority], border: `1px solid ${priorityColor[wo.priority]}30`, flexShrink: 0 }}>
                      {wo.priority === "High" ? "!" : wo.priority === "Medium" ? "•" : "–"}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{wo.title}</div>
                      <div style={{ fontSize: 11, color: T.textDim, marginTop: 2 }}>{prop?.name}{!mob && ` · ${vendor?.name || "Unassigned"}`} · #{wo.id}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
                    {!mob && wo.cost && <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>{fmtCurrency(wo.cost)}</span>}
                    <Badge text={wo.status} colorMap={statusColor} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  // ══════════════════════════════
  // VENDORS
  // ══════════════════════════════
  const Vendors = () => (
    <div>
      <PageHeader tag="Network" title="Vendors" sub={`${vendors.length} vendors in your network`} mob={mob}
        action={<Btn primary full={mob} onClick={() => setModal("addVendor")}>+ Add Vendor</Btn>} />
      <GroupedView mob={mob} grouped={groupByStateCity(vendors)} renderCard={v => (
        <Card key={v.id} hover>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{v.name}</div>
              <div style={{ fontSize: 12, color: T.textMuted, marginTop: 3 }}>{v.specialty}</div>
            </div>
            <div style={{ padding: "4px 9px", borderRadius: 4, background: T.accent + "18", fontSize: 13, fontWeight: 700, color: T.accent, border: `1px solid ${T.accent}30`, flexShrink: 0 }}>★ {v.rating}</div>
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
            <a href={`tel:${v.phone}`} style={{ display: "block", fontSize: 12, color: T.textMuted, marginBottom: 4, textDecoration: "none", minHeight: 28, lineHeight: "28px" }}>📞 {v.phone}</a>
            <a href={`mailto:${v.email}`} style={{ display: "block", fontSize: 12, color: T.textMuted, marginBottom: 4, textDecoration: "none", minHeight: 28, lineHeight: "28px" }}>✉ {v.email}</a>
            <div style={{ fontSize: 11, color: T.textDim, marginTop: 6 }}>{v.jobs} jobs completed</div>
          </div>
        </Card>
      )} />
    </div>
  );

  // ══════════════════════════════
  // RECEIPTS
  // ══════════════════════════════
  const Receipts = () => (
    <div>
      <PageHeader tag="Financials" title="Receipts" sub={`${receipts.length} receipts · ${fmtCurrency(receipts.reduce((s, r) => s + r.amount, 0))} total`} mob={mob}
        action={<Btn primary full={mob} onClick={() => setModal("addReceipt")}>+ Upload Receipt</Btn>} />
      {receipts.length === 0 ? <EmptyState icon="🧾" title="No receipts yet" sub="Upload your first receipt" /> : mob ? (
        /* Mobile: Card list instead of table */
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {receipts.map(r => {
            const prop = properties.find(p => p.id === r.propertyId);
            const vendor = vendors.find(v => v.id === r.vendorId);
            return (
              <Card key={r.id} style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>{r.description}</div>
                    <div style={{ fontSize: 11, color: T.textDim, marginTop: 3 }}>{r.date}</div>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: T.red, flexShrink: 0 }}>{fmtCurrency(r.amount)}</div>
                </div>
                <div style={{ display: "flex", gap: 12, fontSize: 11, color: T.textMuted, paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
                  <span>{prop?.name || "—"}</span>
                  <span>·</span>
                  <span>{vendor?.name || "—"}</span>
                </div>
                <div style={{ marginTop: 8 }}><span style={{ fontSize: 12, color: T.accent, fontWeight: 600 }}>📎 {r.fileName}</span></div>
              </Card>
            );
          })}
        </div>
      ) : (
        /* Desktop: Table */
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Date", "Description", "Property", "Vendor", "Amount", "File"].map(h => (
                  <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontSize: 10, fontWeight: 700, color: T.textDim, textTransform: "uppercase", letterSpacing: "1.2px", borderBottom: `1px solid ${T.border}`, background: T.bgInput }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {receipts.map(r => {
                const prop = properties.find(p => p.id === r.propertyId);
                const vendor = vendors.find(v => v.id === r.vendorId);
                return (
                  <tr key={r.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                    <td style={{ padding: "14px 18px", fontWeight: 600, color: T.text }}>{r.date}</td>
                    <td style={{ padding: "14px 18px", color: T.textMuted }}>{r.description}</td>
                    <td style={{ padding: "14px 18px", color: T.textDim }}>{prop?.name || "—"}</td>
                    <td style={{ padding: "14px 18px", color: T.textDim }}>{vendor?.name || "—"}</td>
                    <td style={{ padding: "14px 18px", fontWeight: 700, color: T.red }}>{fmtCurrency(r.amount)}</td>
                    <td style={{ padding: "14px 18px" }}><span style={{ fontSize: 12, color: T.accent, fontWeight: 600 }}>📎 {r.fileName}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );

  // ══════════════════════════════
  // MODALS
  // ══════════════════════════════
  const AddPropertyModal = () => {
    const [form, setForm] = useState({ name: "", address: "", city: "", state: "", type: "Vacation Home", owner: "", rent: "",
      tenantName: "", tenantPhone: "", tenantEmail: "", leaseStart: "", leaseEnd: "", deposit: "", tenantNotes: "", leaseFile: "",
      platform: "Airbnb", listingUrl: "", avgNightly: "", occupancyRate: "", superhost: false, providerNotes: "" });
    const save = () => {
      if (!form.name || !form.city || !form.state) return;
      const icons = { "Vacation Home": "🏡", "Short-Term Rental": "🏖️", "Long-Term Rental": "🏢" };
      const tenant = form.type === "Long-Term Rental" && form.tenantName ? { name: form.tenantName, phone: form.tenantPhone, email: form.tenantEmail, leaseStart: form.leaseStart, leaseEnd: form.leaseEnd, deposit: Number(form.deposit) || 0, notes: form.tenantNotes, leaseFile: form.leaseFile || null } : null;
      const provider = form.type === "Short-Term Rental" && form.platform ? { platform: form.platform, listingUrl: form.listingUrl, avgNightly: Number(form.avgNightly) || 0, occupancyRate: Number(form.occupancyRate) || 0, superhost: form.superhost, notes: form.providerNotes } : null;
      setProperties(prev => [...prev, { id: nextId(prev), name: form.name, address: form.address, city: form.city, state: form.state, type: form.type, owner: form.owner, rent: Number(form.rent) || 0, status: "Active", image: icons[form.type] || "🏠", tenant, provider }]);
      setModal(null);
    };
    const isLTR = form.type === "Long-Term Rental";
    const isSTR = form.type === "Short-Term Rental";
    return (
      <Modal open title="Add Property" onClose={() => setModal(null)} mob={mob}>
        <Input mob={mob} label="Property Name" placeholder="e.g. Sunset Beach House" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <Input mob={mob} label="Street Address" placeholder="123 Main St" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="City" placeholder="Denver" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
          <Input mob={mob} label="State" placeholder="CO" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Select mob={mob} label="Property Type" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
            options={[{ value: "Vacation Home", label: "Vacation Home" }, { value: "Short-Term Rental", label: "Short-Term Rental" }, { value: "Long-Term Rental", label: "Long-Term Rental" }]} />
          <Input mob={mob} label="Rent ($)" type="number" placeholder="0" value={form.rent} onChange={e => setForm({ ...form, rent: e.target.value })} />
        </div>
        <Input mob={mob} label="Owner Name" placeholder="Property owner" value={form.owner} onChange={e => setForm({ ...form, owner: e.target.value })} />

        {/* Conditional: Long-Term Rental → Tenant */}
        {isLTR && <>
          <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "18px 0 12px" }}>
            <Star size={8} />
            <span style={{ fontSize: 10, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Tenant Information (Optional)</span>
          </div>
          <Input mob={mob} label="Tenant Name" placeholder="Full name" value={form.tenantName} onChange={e => setForm({ ...form, tenantName: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Input mob={mob} label="Phone" placeholder="(555) 555-0000" value={form.tenantPhone} onChange={e => setForm({ ...form, tenantPhone: e.target.value })} />
            <Input mob={mob} label="Email" placeholder="tenant@email.com" value={form.tenantEmail} onChange={e => setForm({ ...form, tenantEmail: e.target.value })} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Input mob={mob} label="Lease Start" type="date" value={form.leaseStart} onChange={e => setForm({ ...form, leaseStart: e.target.value })} />
            <Input mob={mob} label="Lease End" type="date" value={form.leaseEnd} onChange={e => setForm({ ...form, leaseEnd: e.target.value })} />
          </div>
          <Input mob={mob} label="Security Deposit ($)" type="number" placeholder="0" value={form.deposit} onChange={e => setForm({ ...form, deposit: e.target.value })} />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: T.textMuted, marginBottom: 6, letterSpacing: "1.2px", textTransform: "uppercase" }}>Lease Document</label>
            <div style={{ border: `2px dashed ${form.leaseFile ? T.green + "50" : T.border}`, borderRadius: 8, padding: mob ? 14 : 16, textAlign: "center",
              background: form.leaseFile ? T.green + "06" : T.bgInput, cursor: "pointer", minHeight: 44 }}
              onClick={() => { const input = document.createElement('input'); input.type = 'file'; input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
                input.onchange = e => { const f = e.target.files[0]; if (f) setForm(prev => ({ ...prev, leaseFile: f.name })); }; input.click(); }}>
              {form.leaseFile ? (
                <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
                  <span style={{ fontSize: 16 }}>📄</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{form.leaseFile}</span>
                  <button onClick={e => { e.stopPropagation(); setForm(prev => ({ ...prev, leaseFile: "" })); }}
                    style={{ background: "none", border: "none", color: T.red, fontSize: 14, cursor: "pointer", padding: 2 }}>✕</button>
                </div>
              ) : (
                <div><span style={{ fontSize: 16 }}>📎</span> <span style={{ fontSize: 12, color: T.textMuted }}>{mob ? "Tap to upload lease" : "Click to upload lease (PDF, DOC, DOCX)"}</span></div>
              )}
            </div>
          </div>
        </>}

        {/* Conditional: Short-Term Rental → Provider */}
        {isSTR && <>
          <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "18px 0 12px" }}>
            <Star size={8} />
            <span style={{ fontSize: 10, fontWeight: 700, color: T.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Booking Provider (Optional)</span>
          </div>
          <Select mob={mob} label="Platform" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}
            options={RENTAL_PROVIDERS.map(p => ({ value: p, label: p }))} />
          <Input mob={mob} label="Listing URL" placeholder="airbnb.com/rooms/..." value={form.listingUrl} onChange={e => setForm({ ...form, listingUrl: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Input mob={mob} label="Avg. Nightly Rate ($)" type="number" placeholder="0" value={form.avgNightly} onChange={e => setForm({ ...form, avgNightly: e.target.value })} />
            <Input mob={mob} label="Occupancy Rate (%)" type="number" placeholder="0" value={form.occupancyRate} onChange={e => setForm({ ...form, occupancyRate: e.target.value })} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, minHeight: 44 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: T.textMuted }}>
              <input type="checkbox" checked={form.superhost} onChange={e => setForm({ ...form, superhost: e.target.checked })}
                style={{ width: 18, height: 18, accentColor: T.accent }} />
              Superhost / Premier Host Status
            </label>
          </div>
        </>}

        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "flex-end" }}>
          <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
          <Btn primary full={mob} onClick={save}>Add Property</Btn>
        </div>
      </Modal>
    );
  };

  // Edit Tenant Modal
  const EditTenantModal = () => {
    const prop = detailId ? properties.find(p => p.id === detailId) : null;
    if (!prop) return null;
    const t = prop.tenant || {};
    const [form, setForm] = useState({ name: t.name || "", phone: t.phone || "", email: t.email || "", leaseStart: t.leaseStart || "", leaseEnd: t.leaseEnd || "", deposit: t.deposit || "", notes: t.notes || "", leaseFile: t.leaseFile || "" });
    const [dragOver, setDragOver] = useState(false);
    const save = () => {
      const tenant = form.name ? { name: form.name, phone: form.phone, email: form.email, leaseStart: form.leaseStart, leaseEnd: form.leaseEnd, deposit: Number(form.deposit) || 0, notes: form.notes, leaseFile: form.leaseFile || null } : null;
      setProperties(prev => prev.map(p => p.id === prop.id ? { ...p, tenant } : p));
      setModal(null);
    };
    const removeTenant = () => {
      setProperties(prev => prev.map(p => p.id === prop.id ? { ...p, tenant: null } : p));
      setModal(null);
    };
    const pickFile = () => {
      const input = document.createElement('input'); input.type = 'file'; input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
      input.onchange = e => { const f = e.target.files[0]; if (f) setForm(prev => ({ ...prev, leaseFile: f.name })); }; input.click();
    };
    return (
      <Modal open title={prop.tenant ? "Edit Tenant" : "Add Tenant"} onClose={() => setModal(null)} mob={mob}>
        <Input mob={mob} label="Tenant Name" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="Phone" placeholder="(555) 555-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <Input mob={mob} label="Email" placeholder="tenant@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="Lease Start" type="date" value={form.leaseStart} onChange={e => setForm({ ...form, leaseStart: e.target.value })} />
          <Input mob={mob} label="Lease End" type="date" value={form.leaseEnd} onChange={e => setForm({ ...form, leaseEnd: e.target.value })} />
        </div>
        <Input mob={mob} label="Security Deposit ($)" type="number" placeholder="0" value={form.deposit} onChange={e => setForm({ ...form, deposit: e.target.value })} />

        {/* Lease File Upload */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: T.textMuted, marginBottom: 6, letterSpacing: "1.2px", textTransform: "uppercase" }}>Lease Document</label>
          <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) setForm(prev => ({ ...prev, leaseFile: f.name })); }}
            style={{ border: `2px dashed ${dragOver ? T.accent : form.leaseFile ? T.green + "50" : T.border}`, borderRadius: 8, padding: mob ? 16 : 18, textAlign: "center",
              background: dragOver ? T.accent + "08" : form.leaseFile ? T.green + "06" : T.bgInput, transition: "all .2s", cursor: "pointer", minHeight: 44 }}
            onClick={pickFile}>
            {form.leaseFile ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: T.green + "18", border: `1px solid ${T.green}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>📄</div>
                <div style={{ textAlign: "left", minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{form.leaseFile}</div>
                  <div style={{ fontSize: 10, color: T.textDim, marginTop: 1 }}>Tap to replace file</div>
                </div>
                <button onClick={e => { e.stopPropagation(); setForm(prev => ({ ...prev, leaseFile: "" })); }}
                  style={{ background: "none", border: "none", color: T.red, fontSize: 16, cursor: "pointer", padding: 4, minWidth: 32, minHeight: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              </div>
            ) : (
              <div>
                <span style={{ fontSize: 20 }}>📎</span>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.textMuted, marginTop: 4 }}>{mob ? "Tap to upload lease" : "Drag & drop or click to upload lease"}</div>
                <div style={{ fontSize: 10, color: T.textDim, marginTop: 2 }}>PDF, DOC, DOCX, JPG, PNG</div>
              </div>
            )}
          </div>
        </div>

        <Textarea mob={mob} label="Notes" placeholder="Pet info, special conditions, etc." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "space-between" }}>
          <div>{prop.tenant && <Btn style={{ color: T.red, borderColor: T.red + "40" }} full={mob} onClick={removeTenant}>Remove Tenant</Btn>}</div>
          <div style={{ display: "flex", gap: 10, flexDirection: mob ? "column-reverse" : "row" }}>
            <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
            <Btn primary full={mob} onClick={save}>Save Tenant</Btn>
          </div>
        </div>
      </Modal>
    );
  };

  // Edit Provider Modal
  const EditProviderModal = () => {
    const prop = detailId ? properties.find(p => p.id === detailId) : null;
    if (!prop) return null;
    const pr = prop.provider || {};
    const [form, setForm] = useState({ platform: pr.platform || "Airbnb", listingUrl: pr.listingUrl || "", avgNightly: pr.avgNightly || "", occupancyRate: pr.occupancyRate || "", superhost: pr.superhost || false, notes: pr.notes || "" });
    const save = () => {
      const provider = form.platform ? { platform: form.platform, listingUrl: form.listingUrl, avgNightly: Number(form.avgNightly) || 0, occupancyRate: Number(form.occupancyRate) || 0, superhost: form.superhost, notes: form.notes } : null;
      setProperties(prev => prev.map(p => p.id === prop.id ? { ...p, provider } : p));
      setModal(null);
    };
    const removeProvider = () => {
      setProperties(prev => prev.map(p => p.id === prop.id ? { ...p, provider: null } : p));
      setModal(null);
    };
    return (
      <Modal open title={prop.provider ? "Edit Provider" : "Add Provider"} onClose={() => setModal(null)} mob={mob}>
        <Select mob={mob} label="Platform" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}
          options={RENTAL_PROVIDERS.map(p => ({ value: p, label: p }))} />
        <Input mob={mob} label="Listing URL" placeholder="airbnb.com/rooms/..." value={form.listingUrl} onChange={e => setForm({ ...form, listingUrl: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="Avg. Nightly Rate ($)" type="number" placeholder="0" value={form.avgNightly} onChange={e => setForm({ ...form, avgNightly: e.target.value })} />
          <Input mob={mob} label="Occupancy Rate (%)" type="number" placeholder="0" value={form.occupancyRate} onChange={e => setForm({ ...form, occupancyRate: e.target.value })} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, minHeight: 44 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: T.textMuted }}>
            <input type="checkbox" checked={form.superhost} onChange={e => setForm({ ...form, superhost: e.target.checked })}
              style={{ width: 18, height: 18, accentColor: T.accent }} />
            Superhost / Premier Host Status
          </label>
        </div>
        <Textarea mob={mob} label="Notes" placeholder="Cross-listings, minimum stays, etc." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "space-between" }}>
          <div>{prop.provider && <Btn style={{ color: T.red, borderColor: T.red + "40" }} full={mob} onClick={removeProvider}>Remove Provider</Btn>}</div>
          <div style={{ display: "flex", gap: 10, flexDirection: mob ? "column-reverse" : "row" }}>
            <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
            <Btn primary full={mob} onClick={save}>Save Provider</Btn>
          </div>
        </div>
      </Modal>
    );
  };

  const AddWorkOrderModal = () => {
    const [form, setForm] = useState({ title: "", propertyId: properties[0]?.id || "", priority: "Medium", vendorId: "", description: "", cost: "" });
    const save = () => {
      if (!form.title || !form.propertyId) return;
      setWorkOrders(prev => [...prev, { id: nextId(prev), ...form, propertyId: Number(form.propertyId), vendorId: form.vendorId ? Number(form.vendorId) : null,
        cost: form.cost ? Number(form.cost) : null, status: "Open", created: new Date().toISOString().split("T")[0] }]);
      setModal(null);
    };
    return (
      <Modal open title="New Work Order" onClose={() => setModal(null)} mob={mob}>
        <Input mob={mob} label="Title" placeholder="Brief description of the issue" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <Select mob={mob} label="Property" value={form.propertyId} onChange={e => setForm({ ...form, propertyId: e.target.value })}
          options={properties.map(p => ({ value: p.id, label: `${p.name} — ${p.city}, ${p.state}` }))} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Select mob={mob} label="Priority" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}
            options={[{ value: "Low", label: "Low" }, { value: "Medium", label: "Medium" }, { value: "High", label: "High" }]} />
          <Input mob={mob} label="Est. Cost ($)" type="number" placeholder="0" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} />
        </div>
        <Select mob={mob} label="Assign Vendor" value={form.vendorId} onChange={e => setForm({ ...form, vendorId: e.target.value })}
          options={[{ value: "", label: "— Unassigned —" }, ...vendors.map(v => ({ value: v.id, label: `${v.name} (${v.specialty})` }))]} />
        <Textarea mob={mob} label="Description" placeholder="Detailed description of the work needed" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "flex-end" }}>
          <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
          <Btn primary full={mob} onClick={save}>Create Work Order</Btn>
        </div>
      </Modal>
    );
  };

  const AddVendorModal = () => {
    const [form, setForm] = useState({ name: "", specialty: "", phone: "", email: "", city: "", state: "" });
    const save = () => {
      if (!form.name || !form.city || !form.state) return;
      setVendors(prev => [...prev, { id: nextId(prev), ...form, rating: 0, jobs: 0 }]);
      setModal(null);
    };
    return (
      <Modal open title="Add Vendor" onClose={() => setModal(null)} mob={mob}>
        <Input mob={mob} label="Company Name" placeholder="e.g. Acme Plumbing" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <Input mob={mob} label="Specialty" placeholder="e.g. Plumbing, Electrical" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="City" placeholder="Denver" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
          <Input mob={mob} label="State" placeholder="CO" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Input mob={mob} label="Phone" placeholder="(555) 555-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <Input mob={mob} label="Email" placeholder="contact@vendor.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "flex-end" }}>
          <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
          <Btn primary full={mob} onClick={save}>Add Vendor</Btn>
        </div>
      </Modal>
    );
  };

  const AddReceiptModal = () => {
    const [form, setForm] = useState({ propertyId: properties[0]?.id || "", vendorId: "", workOrderId: "", amount: "", date: new Date().toISOString().split("T")[0], description: "", fileName: "" });
    const [dragOver, setDragOver] = useState(false);
    const save = () => {
      if (!form.amount || !form.propertyId) return;
      setReceipts(prev => [...prev, { id: nextId(prev), ...form, propertyId: Number(form.propertyId), vendorId: form.vendorId ? Number(form.vendorId) : null,
        workOrderId: form.workOrderId ? Number(form.workOrderId) : null, amount: Number(form.amount), fileName: form.fileName || "receipt.pdf" }]);
      setModal(null);
    };
    return (
      <Modal open title="Upload Receipt" onClose={() => setModal(null)} mob={mob}>
        <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) setForm(prev => ({ ...prev, fileName: f.name })); }}
          style={{ border: `2px dashed ${dragOver ? T.accent : T.border}`, borderRadius: 8, padding: mob ? 24 : 32, textAlign: "center", marginBottom: 18,
            background: dragOver ? T.accent + "08" : T.bgInput, transition: "all .2s", cursor: "pointer", minHeight: 44 }}
          onClick={() => { const input = document.createElement('input'); input.type = 'file'; input.accept = '.pdf,.jpg,.jpeg,.png'; input.onchange = e => { const f = e.target.files[0]; if (f) setForm(prev => ({ ...prev, fileName: f.name })); }; input.click(); }}>
          {form.fileName ? (
            <div><span style={{ fontSize: 24 }}>📎</span><div style={{ fontSize: 14, fontWeight: 600, color: T.text, marginTop: 6 }}>{form.fileName}</div><div style={{ fontSize: 11, color: T.textDim, marginTop: 3 }}>Tap to change</div></div>
          ) : (
            <div><span style={{ fontSize: 24 }}>📤</span><div style={{ fontSize: 13, fontWeight: 600, color: T.textMuted, marginTop: 6 }}>{mob ? "Tap to select a file" : "Drag & drop or click to browse"}</div><div style={{ fontSize: 11, color: T.textDim, marginTop: 3 }}>PDF, JPG, PNG</div></div>
          )}
        </div>
        <Select mob={mob} label="Property" value={form.propertyId} onChange={e => setForm({ ...form, propertyId: e.target.value })}
          options={properties.map(p => ({ value: p.id, label: `${p.name} — ${p.city}, ${p.state}` }))} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Select mob={mob} label="Vendor" value={form.vendorId} onChange={e => setForm({ ...form, vendorId: e.target.value })}
            options={[{ value: "", label: "— None —" }, ...vendors.map(v => ({ value: v.id, label: v.name }))]} />
          <Input mob={mob} label="Amount ($)" type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        </div>
        <Select mob={mob} label="Work Order" value={form.workOrderId} onChange={e => setForm({ ...form, workOrderId: e.target.value })}
          options={[{ value: "", label: "— None —" }, ...workOrders.map(w => ({ value: w.id, label: `#${w.id} — ${w.title}` }))]} />
        <Input mob={mob} label="Date" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <Input mob={mob} label="Description" placeholder="What is this receipt for?" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div style={{ display: "flex", gap: 10, marginTop: 8, flexDirection: mob ? "column-reverse" : "row", justifyContent: "flex-end" }}>
          <Btn full={mob} onClick={() => setModal(null)}>Cancel</Btn>
          <Btn primary full={mob} onClick={save}>Save Receipt</Btn>
        </div>
      </Modal>
    );
  };

  // ══════════════════════════════
  // LAYOUT
  // ══════════════════════════════
  const pages = { dashboard: Dashboard, properties: Properties, workorders: WorkOrders, vendors: Vendors, receipts: Receipts };
  const PageComponent = pages[page] || Dashboard;

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: T.bg, minHeight: "100vh", display: "flex", flexDirection: mob ? "column" : "row", color: T.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes modalIn { from { opacity:0; transform: scale(.97) translateY(6px); } to { opacity:1; transform: none; } }
        @keyframes sheetUp { from { opacity:0; transform: translateY(100%); } to { opacity:1; transform: none; } }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 5px; height: 4px; }
        ::-webkit-scrollbar-track { background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
        ::selection { background: ${T.accent}40; color: ${T.text}; }
        option { background: ${T.bgCard}; color: ${T.text}; }
        body { margin: 0; background: ${T.bg}; }
        input, select, textarea { font-size: 16px !important; }
      `}</style>

      {/* ── MOBILE: Top header ── */}
      {mob && (
        <header style={{ position: "sticky", top: 0, zIndex: 100, background: T.bgCard, borderBottom: `1px solid ${T.border}`,
          padding: "14px 20px", display: "flex", alignItems: "center", gap: 8 }}>
          <Star size={14} color={T.accent} />
          <span style={{ fontSize: 18, fontWeight: 800, color: T.text, letterSpacing: "2.5px", textTransform: "uppercase" }}>Horyzon</span>
          <span style={{ fontSize: 9, color: T.textDim, letterSpacing: "1.5px", textTransform: "uppercase", marginLeft: 4, marginTop: 2 }}>PM</span>
        </header>
      )}

      {/* ── DESKTOP: Sidebar ── */}
      {!mob && (
        <aside style={{ width: 250, background: T.bgCard, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0, minHeight: "100vh" }}>
          <div style={{ padding: "28px 24px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Star size={16} color={T.accent} />
              <span style={{ fontSize: 22, fontWeight: 800, color: T.text, letterSpacing: "3px", textTransform: "uppercase" }}>Horyzon</span>
            </div>
            <div style={{ fontSize: 9, color: T.textDim, letterSpacing: "2.5px", textTransform: "uppercase", marginLeft: 24, marginTop: 2 }}>Property Management</div>
            <div style={{ width: 60, height: 2, background: `linear-gradient(90deg, transparent, ${T.accent}, transparent)`, marginTop: 16 }} />
          </div>
          <nav style={{ flex: 1, padding: "8px 12px" }}>
            {navItems.map(item => {
              const active = page === item.key;
              return (
                <button key={item.key} onClick={() => { setPage(item.key); setDetailId(null); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "11px 14px", marginBottom: 2,
                    borderRadius: 6, border: active ? `1px solid ${T.accent}30` : "1px solid transparent",
                    cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
                    letterSpacing: active ? "1px" : ".5px", textTransform: "uppercase",
                    background: active ? T.accent + "12" : "transparent",
                    color: active ? T.accent : T.textDim, transition: "all .15s" }}>
                  <span style={{ fontSize: 15, width: 20, textAlign: "center", opacity: active ? 1 : .5 }}>{item.icon}</span>
                  {item.key === "workorders" ? "Work Orders" : item.label}
                </button>
              );
            })}
          </nav>
          <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: T.textDim, letterSpacing: "1px" }}>
              <Star size={8} color={T.textDim} /> Horyzon Properties © 2026
            </div>
          </div>
        </aside>
      )}

      {/* ── MAIN CONTENT ── */}
      <main style={{ flex: 1, padding: mob ? "16px 16px 100px" : "32px 40px", overflow: "auto", maxHeight: mob ? "none" : "100vh",
        WebkitOverflowScrolling: "touch" }}>
        <PageComponent />
      </main>

      {/* ── MOBILE: Bottom Tab Bar ── */}
      {mob && (
        <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
          background: T.bgCard, borderTop: `1px solid ${T.border}`,
          display: "flex", justifyContent: "space-around", alignItems: "center",
          paddingBottom: "env(safe-area-inset-bottom, 8px)", paddingTop: 6 }}>
          {navItems.map(item => {
            const active = page === item.key;
            return (
              <button key={item.key} onClick={() => { setPage(item.key); setDetailId(null); }}
                style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  padding: "6px 8px", minWidth: 56, minHeight: 48,
                  color: active ? T.accent : T.textDim, transition: "color .15s" }}>
                <span style={{ fontSize: 18, lineHeight: 1 }}>{item.icon}</span>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase" }}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* ── MODALS ── */}
      {modal === "addProperty" && <AddPropertyModal />}
      {modal === "addWorkOrder" && <AddWorkOrderModal />}
      {modal === "addVendor" && <AddVendorModal />}
      {modal === "addReceipt" && <AddReceiptModal />}
      {modal === "editTenant" && <EditTenantModal />}
      {modal === "editProvider" && <EditProviderModal />}
    </div>
  );
}
