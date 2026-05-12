import React, { useEffect, useMemo, useState } from "https://esm.sh/react@18.2.0";
import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";

const h = React.createElement;

const now = "12 May 2026";

const moduleLabels = {
  CDS: "CDS",
  Transit: "Transit",
  SANDS: "S&S",
};

const statusStyles = {
  Submitted: "bg-blue-50 text-blue-700 ring-blue-200",
  "Under Review": "bg-amber-50 text-amber-800 ring-amber-200",
  Accepted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  "Pending Docs": "bg-violet-50 text-violet-700 ring-violet-200",
  Draft: "bg-slate-100 text-slate-700 ring-slate-300",
};

const initialDeclarations = [
  {
    id: "cds-001",
    module: "CDS",
    reference: "GBIM-2026-05842",
    type: "CDS Import Full Declaration",
    direction: "Import",
    status: "Under Review",
    date: "2026-05-12",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Rotterdam to London Gateway",
    goods: "Industrial valve assemblies",
    mrn: "26GB8D92C5167045M6",
    updated: "Today, 10:42",
    createdBy: "Broker operations",
    summary:
      "Header data has been prepared by the broker. Supporting documents are linked and the declaration is awaiting final broker checks.",
    documents: [
      { name: "Commercial invoice INV-77421.pdf", type: "Invoice", uploadedBy: "Priya Shah", date: "12 May 2026", size: "226 KB" },
      { name: "Packing list PL-77421.xlsx", type: "Packing list", uploadedBy: "Priya Shah", date: "12 May 2026", size: "88 KB" },
    ],
    timeline: [
      { label: "Draft created", date: "10 May 2026", complete: true },
      { label: "Documents received", date: "12 May 2026", complete: true },
      { label: "Broker review", date: "In progress", complete: true },
      { label: "Submitted to CDS", date: "Pending", complete: false },
      { label: "Final outcome", date: "Pending", complete: false },
    ],
  },
  {
    id: "cds-002",
    module: "CDS",
    reference: "GBEX-2026-00918",
    type: "CDS Export Full Declaration",
    direction: "Export",
    status: "Accepted",
    date: "2026-05-10",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Felixstowe to Hamburg",
    goods: "Precision machined parts",
    mrn: "26GB4E8129159440C7",
    updated: "10 May 2026, 16:18",
    createdBy: "Broker operations",
    summary:
      "The declaration has been accepted. Final documents remain available for download for customer reconciliation.",
    documents: [
      { name: "Export declaration confirmation.pdf", type: "Confirmation", uploadedBy: "CDMS", date: "10 May 2026", size: "174 KB" },
    ],
    timeline: [
      { label: "Draft created", date: "08 May 2026", complete: true },
      { label: "Broker review", date: "09 May 2026", complete: true },
      { label: "Submitted to CDS", date: "10 May 2026", complete: true },
      { label: "Accepted", date: "10 May 2026", complete: true },
    ],
  },
  {
    id: "cds-003",
    module: "CDS",
    reference: "GBIM-2026-05766",
    type: "CDS Simplified Declaration",
    direction: "Import",
    status: "Pending Docs",
    date: "2026-05-08",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Dublin to Liverpool",
    goods: "Electrical components",
    mrn: "Not yet submitted",
    updated: "08 May 2026, 13:06",
    createdBy: "Broker operations",
    summary:
      "The broker has requested supporting documents before completing the declaration data in CDMS.",
    documents: [],
    timeline: [
      { label: "Draft created", date: "08 May 2026", complete: true },
      { label: "Documents requested", date: "08 May 2026", complete: true },
      { label: "Documents received", date: "Pending", complete: false },
      { label: "Broker review", date: "Pending", complete: false },
    ],
  },
  {
    id: "cds-004",
    module: "CDS",
    reference: "GBIM-2026-05601",
    type: "CDS Import Full Declaration",
    direction: "Import",
    status: "Submitted",
    date: "2026-05-05",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Antwerp to Immingham",
    goods: "Automotive fasteners",
    mrn: "26GB5D90B1215944M1",
    updated: "05 May 2026, 14:52",
    createdBy: "Broker operations",
    summary:
      "Submitted to CDS. The portal shows status only; technical validation details remain managed by the broker in CDMS.",
    documents: [
      { name: "Bill of lading BOL-6612.pdf", type: "Bill of lading", uploadedBy: "Megan Carter", date: "05 May 2026", size: "312 KB" },
    ],
    timeline: [
      { label: "Draft created", date: "04 May 2026", complete: true },
      { label: "Broker review", date: "05 May 2026", complete: true },
      { label: "Submitted to CDS", date: "05 May 2026", complete: true },
      { label: "Final outcome", date: "Pending", complete: false },
    ],
  },
  {
    id: "transit-001",
    module: "Transit",
    reference: "TAD-2026-14022",
    type: "Union Transit Movement",
    direction: "Import",
    status: "Accepted",
    date: "2026-05-11",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Calais to Birmingham",
    goods: "Consolidated freight",
    mrn: "26GBTRN9016228",
    updated: "11 May 2026, 15:22",
    createdBy: "Broker operations",
    summary:
      "Transit declarations are visible in Phase 1. New Transit request creation is not available from the portal.",
    documents: [
      { name: "Transit accompanying document.pdf", type: "TAD", uploadedBy: "CDMS", date: "11 May 2026", size: "201 KB" },
    ],
    timeline: [
      { label: "Movement created", date: "10 May 2026", complete: true },
      { label: "Guarantee accepted", date: "11 May 2026", complete: true },
      { label: "Transit accepted", date: "11 May 2026", complete: true },
    ],
  },
  {
    id: "transit-002",
    module: "Transit",
    reference: "TAD-2026-13970",
    type: "Common Transit Movement",
    direction: "Export",
    status: "Under Review",
    date: "2026-05-07",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Manchester to Zeebrugge",
    goods: "Aerospace tooling",
    mrn: "26GBTRN9014428",
    updated: "07 May 2026, 11:08",
    createdBy: "Broker operations",
    summary:
      "The broker is reviewing movement details. Portal users can monitor progress and attach documents only.",
    documents: [],
    timeline: [
      { label: "Movement created", date: "07 May 2026", complete: true },
      { label: "Broker review", date: "In progress", complete: true },
      { label: "Submitted", date: "Pending", complete: false },
    ],
  },
  {
    id: "sands-001",
    module: "SANDS",
    reference: "ENS-2026-44280",
    type: "Entry Summary Declaration",
    direction: "Import",
    status: "Submitted",
    date: "2026-05-12",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Gothenburg to Teesport",
    goods: "Timber products",
    mrn: "26GBENS440812",
    updated: "Today, 08:12",
    createdBy: "Broker operations",
    summary:
      "Safety & Security declarations are visible in Phase 1. The broker owns any required follow-up in CDMS.",
    documents: [
      { name: "Carrier manifest.pdf", type: "Manifest", uploadedBy: "Megan Carter", date: "12 May 2026", size: "468 KB" },
    ],
    timeline: [
      { label: "Declaration prepared", date: "11 May 2026", complete: true },
      { label: "Submitted", date: "12 May 2026", complete: true },
      { label: "Outcome received", date: "Pending", complete: false },
    ],
  },
  {
    id: "sands-002",
    module: "SANDS",
    reference: "EXS-2026-33714",
    type: "Exit Summary Declaration",
    direction: "Export",
    status: "Rejected",
    date: "2026-05-03",
    broker: "CNS Customs Brokerage",
    customer: "Westport Components Ltd",
    partyCode: "WCLGB001",
    route: "Bristol to Bilbao",
    goods: "Retail fixtures",
    mrn: "26GBEXS33714",
    updated: "03 May 2026, 17:44",
    createdBy: "Broker operations",
    summary:
      "The current module status is visible. Rejection detail remains within CDMS for broker handling and customer follow-up.",
    documents: [
      { name: "Shipping instruction.pdf", type: "Instruction", uploadedBy: "Priya Shah", date: "03 May 2026", size: "142 KB" },
    ],
    timeline: [
      { label: "Declaration prepared", date: "03 May 2026", complete: true },
      { label: "Submitted", date: "03 May 2026", complete: true },
      { label: "Rejected", date: "03 May 2026", complete: true },
      { label: "Broker follow-up", date: "In progress", complete: true },
    ],
  },
];

const reportRows = [
  { reference: "GBIM-2026-05842", module: "CDS", direction: "Import", status: "Under Review", date: "12 May 2026", docs: 2 },
  { reference: "GBEX-2026-00918", module: "CDS", direction: "Export", status: "Accepted", date: "10 May 2026", docs: 1 },
  { reference: "TAD-2026-14022", module: "Transit", direction: "Import", status: "Accepted", date: "11 May 2026", docs: 1 },
  { reference: "ENS-2026-44280", module: "S&S", direction: "Import", status: "Submitted", date: "12 May 2026", docs: 1 },
];

const usersSeed = [
  { name: "Priya Shah", email: "priya.shah@westport.example", role: "Operations", parties: "WCLGB001", status: "Active", lastLogin: "Today, 09:34" },
  { name: "Megan Carter", email: "megan.carter@westport.example", role: "Finance & audit", parties: "WCLGB001", status: "Active", lastLogin: "10 May 2026" },
  { name: "Owen Clarke", email: "owen.clarke@westport.example", role: "Warehouse visibility", parties: "WCLGB001, WCLNI004", status: "Inactive", lastLogin: "24 Apr 2026" },
];

const partiesSeed = [
  { code: "WCLGB001", name: "Westport Components Ltd", roles: "Consignee, Consignor", region: "GB", users: 2 },
  { code: "WCLNI004", name: "Westport Components NI", roles: "Consignee", region: "NI", users: 1 },
  { code: "WCLNL018", name: "Westport Components BV", roles: "Consignor", region: "NL", users: 0 },
];

function Icon({ name, className = "h-4 w-4" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    search: [h("circle", { key: "a", cx: 11, cy: 11, r: 7 }), h("path", { key: "b", d: "m20 20-3.5-3.5" })],
    plus: [h("path", { key: "a", d: "M12 5v14" }), h("path", { key: "b", d: "M5 12h14" })],
    upload: [h("path", { key: "a", d: "M12 16V4" }), h("path", { key: "b", d: "m7 9 5-5 5 5" }), h("path", { key: "c", d: "M20 16.5V20H4v-3.5" })],
    download: [h("path", { key: "a", d: "M12 4v12" }), h("path", { key: "b", d: "m7 11 5 5 5-5" }), h("path", { key: "c", d: "M20 20H4" })],
    file: [h("path", { key: "a", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }), h("path", { key: "b", d: "M14 2v6h6" })],
    shield: [h("path", { key: "a", d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" })],
    chart: [h("path", { key: "a", d: "M4 19V5" }), h("path", { key: "b", d: "M4 19h16" }), h("path", { key: "c", d: "M8 15v-4" }), h("path", { key: "d", d: "M12 15V8" }), h("path", { key: "e", d: "M16 15v-6" })],
    users: [h("path", { key: "a", d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), h("circle", { key: "b", cx: 9, cy: 7, r: 4 }), h("path", { key: "c", d: "M22 21v-2a4 4 0 0 0-3-3.87" }), h("path", { key: "d", d: "M16 3.13a4 4 0 0 1 0 7.75" })],
    lock: [h("rect", { key: "a", x: 5, y: 11, width: 14, height: 10, rx: 2 }), h("path", { key: "b", d: "M8 11V7a4 4 0 0 1 8 0v4" })],
    bell: [h("path", { key: "a", d: "M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" }), h("path", { key: "b", d: "M13.73 21a2 2 0 0 1-3.46 0" })],
    chevron: [h("path", { key: "a", d: "m9 18 6-6-6-6" })],
    edit: [h("path", { key: "a", d: "M12 20h9" }), h("path", { key: "b", d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" })],
    x: [h("path", { key: "a", d: "M18 6 6 18" }), h("path", { key: "b", d: "m6 6 12 12" })],
    check: [h("path", { key: "a", d: "m20 6-11 11-5-5" })],
  };

  return h("svg", common, paths[name] || paths.file);
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [view, setView] = useState("dashboard");
  const [activeModule, setActiveModule] = useState("CDS");
  const [declarations, setDeclarations] = useState(initialDeclarations);
  const [selectedId, setSelectedId] = useState("cds-001");
  const [filters, setFilters] = useState({ search: "", status: "All", from: "", to: "" });
  const [notice, setNotice] = useState("");
  const [users, setUsers] = useState(usersSeed);

  const selectedDeclaration =
    declarations.find((declaration) => declaration.id === selectedId) || declarations[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view, selectedId]);

  function openDeclaration(declaration) {
    setSelectedId(declaration.id);
    setView("detail");
    setNotice("");
  }

  function createDeclaration(form) {
    const id = `cds-draft-${Date.now()}`;
    const document = form.fileName
      ? [{ name: form.fileName, type: "Supporting document", uploadedBy: "Priya Shah", date: now, size: "Uploaded" }]
      : [];

    const draft = {
      id,
      module: "CDS",
      reference: form.reference,
      type: form.type,
      direction: form.direction,
      status: "Draft",
      date: "2026-05-12",
      broker: "CNS Customs Brokerage",
      customer: "Westport Components Ltd",
      partyCode: "WCLGB001",
      route: `${form.origin || "Origin pending"} to ${form.destination || "Destination pending"}`,
      goods: form.goods || "Goods description pending broker completion",
      mrn: "Not yet submitted",
      updated: "Just now",
      createdBy: "Priya Shah via Client Workspace",
      summary:
        "Draft created via Client Workspace. Your broker will complete, validate, and submit this declaration in CDMS.",
      documents: document,
      timeline: [
        { label: "Portal request submitted", date: "Just now", complete: true },
        { label: "Draft created in CDMS", date: "Just now", complete: true },
        { label: "Broker completion", date: "Pending", complete: false },
        { label: "Submitted to CDS", date: "Pending", complete: false },
      ],
    };

    setDeclarations((current) => [draft, ...current]);
    setSelectedId(id);
    setActiveModule("CDS");
    setView("dashboard");
    setNotice("Draft created - your broker will complete this");
  }

  function addDocument(id, fileName) {
    setDeclarations((current) =>
      current.map((declaration) =>
        declaration.id === id
          ? {
              ...declaration,
              status: declaration.status === "Pending Docs" ? "Under Review" : declaration.status,
              documents: [
                ...declaration.documents,
                { name: fileName, type: "Supporting document", uploadedBy: "Priya Shah", date: now, size: "Uploaded" },
              ],
              updated: "Just now",
            }
          : declaration,
      ),
    );
    setNotice(`${fileName} uploaded and associated with the declaration`);
  }

  function addUser() {
    setUsers((current) => [
      {
        name: "New portal user",
        email: "new.user@westport.example",
        role: "Operations",
        parties: "WCLGB001",
        status: "Active",
        lastLogin: "Invite pending",
      },
      ...current,
    ]);
    setNotice("Portal user added for Westport Components Ltd");
  }

  if (!loggedIn) {
    return h(LoginScreen, { onLogin: () => setLoggedIn(true) });
  }

  return h(
    "div",
    { className: "min-h-screen bg-slate-100" },
    h(TopBar, { onLogout: () => setLoggedIn(false), notice }),
    h("div", { className: "mx-auto max-w-[1500px] px-4 pt-3 sm:px-6 md:hidden" }, h(MobileNav, { view, setView })),
    h(
      "div",
      { className: "mx-auto flex max-w-[1500px] gap-0 px-4 pb-8 pt-4 sm:px-6 lg:px-8" },
      h(SideNav, { view, setView }),
      h(
        "main",
        { className: "app-shell min-w-0 flex-1 overflow-hidden rounded border border-slate-200 bg-white shadow-panel md:rounded-l-none md:border-l-0" },
        view === "dashboard" &&
          h(Dashboard, {
            activeModule,
            setActiveModule,
            declarations,
            filters,
            setFilters,
            openDeclaration,
            setView,
            notice,
          }),
        view === "detail" &&
          h(DeclarationDetail, {
            declaration: selectedDeclaration,
            setView,
            addDocument,
            activeModule,
            setActiveModule,
          }),
        view === "new" && h(NewDeclarationFlow, { onCancel: () => setView("dashboard"), onSubmit: createDeclaration }),
        view === "reports" && h(ReportingPage),
        view === "admin" && h(AdminPage, { users, setUsers, addUser }),
      ),
    ),
  );
}

function LoginScreen({ onLogin }) {
  return h(
    "div",
    { className: "min-h-screen overflow-hidden bg-slate-950 text-white" },
    h("div", { className: "absolute inset-0 cdms-grid opacity-70" }),
    h("div", { className: "absolute inset-x-0 top-0 h-1 bg-cns-cyan" }),
    h(
      "div",
      { className: "relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.05fr_0.95fr]" },
      h(
        "section",
        { className: "max-w-2xl" },
        h(
          "div",
          { className: "mb-8 inline-flex items-center gap-3" },
          h("div", { className: "grid h-11 w-11 place-items-center rounded bg-cns-cyan text-lg font-black text-white" }, "C"),
          h(
            "div",
            null,
            h("div", { className: "text-lg font-bold tracking-wide" }, "CDMS"),
            h("div", { className: "text-xs uppercase tracking-[0.28em] text-cyan-200" }, "Client Workspace"),
          ),
        ),
        h("h1", { className: "max-w-xl text-4xl font-semibold leading-tight sm:text-5xl" }, "Broker-scoped customs visibility for operational teams"),
        h(
          "p",
          { className: "mt-5 max-w-xl text-base leading-7 text-slate-300" },
          "View declaration progress, upload supporting documents, create structured CDS requests, and access customer-scoped reports from a secure broker portal.",
        ),
        h(
          "div",
          { className: "mt-8 grid max-w-xl gap-3 sm:grid-cols-3" },
          h(LoginMetric, { label: "Default module", value: "CDS" }),
          h(LoginMetric, { label: "Access model", value: "Party scoped" }),
          h(LoginMetric, { label: "Portal role", value: "Visibility" }),
        ),
      ),
      h(
        "section",
        { className: "rounded border border-white/15 bg-white p-6 text-slate-900 shadow-panel sm:p-8" },
        h("div", { className: "mb-7 flex items-start justify-between gap-4" }, [
          h("div", { key: "text" }, [
            h("h2", { key: "h", className: "text-2xl font-semibold" }, "Broker portal login"),
            h("p", { key: "p", className: "mt-1 text-sm text-slate-500" }, "Use credentials provisioned by your customs broker."),
          ]),
          h("div", { key: "badge", className: "rounded bg-cns-mist px-3 py-2 text-xs font-semibold uppercase tracking-wide text-cns-teal" }, "GB Border Locations"),
        ]),
        h(
          "form",
          {
            onSubmit: (event) => {
              event.preventDefault();
              onLogin();
            },
            className: "space-y-4",
          },
          h(Field, { label: "Username", value: "priya.shah@westport.example", readOnly: true }),
          h(Field, { label: "Password", value: "Demo access", type: "password", readOnly: true }),
          h(
            "button",
            { className: "focus-ring flex w-full items-center justify-center gap-2 rounded bg-cns-teal px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-cns-navy" },
            h(Icon, { name: "lock" }),
            "Sign in",
          ),
        ),
        h(
          "div",
          { className: "mt-6 rounded border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600" },
          "No self-registration. Portal accounts are created and linked to party records by the broker administrator.",
        ),
      ),
    ),
  );
}

function LoginMetric({ label, value }) {
  return h(
    "div",
    { className: "rounded border border-white/15 bg-white/8 p-4 backdrop-blur" },
    h("div", { className: "text-xs uppercase tracking-wide text-cyan-200" }, label),
    h("div", { className: "mt-2 text-lg font-semibold text-white" }, value),
  );
}

function TopBar({ onLogout, notice }) {
  return h(
    "header",
    { className: "border-b border-slate-200 bg-white" },
    h(
      "div",
      { className: "mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8" },
      h(
        "div",
        { className: "flex items-center gap-3" },
        h("div", { className: "grid h-9 w-9 place-items-center rounded bg-cns-navy text-sm font-black text-white" }, "C"),
        h(
          "div",
          null,
          h("div", { className: "text-sm font-bold tracking-wide text-slate-900" }, "CDMS Client Workspace"),
          h("div", { className: "text-xs text-slate-500" }, "CNS Customs Brokerage / Westport Components Ltd"),
        ),
      ),
      h(
        "div",
        { className: "hidden min-w-0 flex-1 justify-center lg:flex" },
        notice
          ? h("div", { className: "truncate rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200" }, notice)
          : h("div", { className: "truncate rounded-full bg-cns-mist px-4 py-2 text-sm font-medium text-cns-navy ring-1 ring-cns-line" }, "Portal visibility is broker-scoped and party-record scoped"),
      ),
      h(
        "div",
        { className: "flex items-center gap-2" },
        h("button", { className: "focus-ring grid h-9 w-9 place-items-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50", title: "Notifications" }, h(Icon, { name: "bell" })),
        h(
          "div",
          { className: "hidden items-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 sm:flex" },
          h("span", { className: "h-2 w-2 rounded-full bg-emerald-500" }),
          "Priya Shah",
        ),
        h("button", { onClick: onLogout, className: "focus-ring rounded border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50" }, "Sign out"),
      ),
    ),
  );
}

function SideNav({ view, setView }) {
  const items = [
    { id: "dashboard", label: "Declarations", icon: "file" },
    { id: "reports", label: "Reporting", icon: "chart" },
    { id: "admin", label: "Broker admin", icon: "users" },
  ];

  return h(
    "aside",
    { className: "hidden w-64 shrink-0 rounded-l border border-slate-200 bg-cns-ink p-3 text-white shadow-panel md:block" },
    h("div", { className: "px-3 py-4" }, [
      h("div", { key: "k", className: "text-xs uppercase tracking-[0.2em] text-cyan-200" }, "Workspace"),
      h("div", { key: "v", className: "mt-1 text-lg font-semibold" }, "GB Border Locations"),
    ]),
    h(
      "nav",
      { className: "space-y-1" },
      items.map((item) =>
        h(
          "button",
          {
            key: item.id,
            onClick: () => setView(item.id),
            className: `focus-ring flex w-full items-center gap-3 rounded px-3 py-3 text-left text-sm font-medium transition ${
              view === item.id || (item.id === "dashboard" && view === "detail") || (item.id === "dashboard" && view === "new")
                ? "bg-white text-cns-ink"
                : "text-slate-300 hover:bg-white/8 hover:text-white"
            }`,
          },
          h(Icon, { name: item.icon }),
          item.label,
        ),
      ),
    ),
    h(
      "div",
      { className: "mt-8 rounded border border-white/10 bg-white/5 p-3 text-xs leading-5 text-slate-300" },
      "Portal users can create CDS drafts, upload documents, and view status. Brokers retain declaration completion and submission ownership.",
    ),
  );
}

function MobileNav({ view, setView }) {
  const items = [
    { id: "dashboard", label: "Declarations", icon: "file" },
    { id: "reports", label: "Reporting", icon: "chart" },
    { id: "admin", label: "Admin", icon: "users" },
  ];

  return h(
    "nav",
    { className: "grid grid-cols-3 gap-2 rounded border border-slate-200 bg-white p-2 shadow-soft" },
    items.map((item) =>
      h(
        "button",
        {
          key: item.id,
          onClick: () => setView(item.id),
          className: `focus-ring flex min-h-11 items-center justify-center gap-2 rounded px-2 text-xs font-semibold ${
            view === item.id || (item.id === "dashboard" && ["detail", "new"].includes(view))
              ? "bg-cns-ink text-white"
              : "bg-slate-50 text-slate-600"
          }`,
        },
        h(Icon, { name: item.icon, className: "h-4 w-4" }),
        item.label,
      ),
    ),
  );
}

function Dashboard({ activeModule, setActiveModule, declarations, filters, setFilters, openDeclaration, setView, notice }) {
  const [loading, setLoading] = useState(false);

  const filteredDeclarations = useMemo(() => {
    return declarations
      .filter((declaration) => declaration.module === activeModule)
      .filter((declaration) => filters.status === "All" || declaration.status === filters.status)
      .filter((declaration) => {
        const term = filters.search.trim().toLowerCase();
        if (!term) return true;
        return [declaration.reference, declaration.type, declaration.direction, declaration.customer, declaration.partyCode]
          .join(" ")
          .toLowerCase()
          .includes(term);
      })
      .filter((declaration) => !filters.from || declaration.date >= filters.from)
      .filter((declaration) => !filters.to || declaration.date <= filters.to);
  }, [activeModule, declarations, filters]);

  function switchModule(module) {
    setLoading(true);
    setActiveModule(module);
    window.setTimeout(() => setLoading(false), 450);
  }

  return h(
    "section",
    { className: "min-h-[calc(100vh-112px)] bg-slate-50" },
    h(
      "div",
      { className: "border-b border-slate-200 bg-white px-5 py-5 sm:px-7" },
      h(
        "div",
        { className: "flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between" },
        h("div", null, [
          h("p", { key: "eyebrow", className: "text-xs font-semibold uppercase tracking-[0.2em] text-cns-teal" }, "Declarations dashboard"),
          h("h1", { key: "title", className: "mt-1 text-2xl font-semibold text-slate-950" }, "Client declaration visibility"),
          h("p", { key: "desc", className: "mt-1 max-w-3xl text-sm text-slate-500" }, "CDS is the default landing view. Transit and S&S are visible for status tracking and document access only."),
        ]),
        h(
          "div",
          { className: "flex flex-wrap items-center gap-2" },
          activeModule === "CDS"
            ? h(
                "button",
                { onClick: () => setView("new"), className: "focus-ring flex items-center gap-2 rounded bg-cns-teal px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-cns-navy" },
                h(Icon, { name: "plus" }),
                "New Declaration Request",
              )
            : h(
                "div",
                { className: "rounded border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-800" },
                `${moduleLabels[activeModule]} request creation is not available in Phase 1`,
              ),
        ),
      ),
      h(ModuleTabs, { activeModule, onChange: switchModule }),
    ),
    h(
      "div",
      { className: "space-y-4 p-5 sm:p-7" },
      notice && h("div", { className: "rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" }, notice),
      h(SummaryStrip, { declarations, activeModule }),
      h(FilterBar, { filters, setFilters }),
      loading
        ? h(LoadingState)
        : filteredDeclarations.length
          ? h(DeclarationsTable, { declarations: filteredDeclarations, openDeclaration })
          : h(EmptyState, { activeModule, clearFilters: () => setFilters({ search: "", status: "All", from: "", to: "" }) }),
    ),
  );
}

function ModuleTabs({ activeModule, onChange }) {
  return h(
    "div",
    { className: "mt-5 flex flex-wrap gap-2" },
    Object.entries(moduleLabels).map(([id, label]) =>
      h(
        "button",
        {
          key: id,
          onClick: () => onChange(id),
          className: `focus-ring rounded px-4 py-2 text-sm font-semibold transition ${
            activeModule === id ? "bg-cns-ink text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`,
        },
        label,
      ),
    ),
  );
}

function SummaryStrip({ declarations, activeModule }) {
  const rows = declarations.filter((declaration) => declaration.module === activeModule);
  const stats = [
    { label: "Visible declarations", value: rows.length },
    { label: "In progress", value: rows.filter((row) => ["Under Review", "Submitted", "Pending Docs", "Draft"].includes(row.status)).length },
    { label: "Documents attached", value: rows.reduce((sum, row) => sum + row.documents.length, 0) },
    { label: "Party records", value: "WCLGB001" },
  ];

  return h(
    "div",
    { className: "grid gap-3 md:grid-cols-4" },
    stats.map((stat) =>
      h(
        "div",
        { key: stat.label, className: "rounded border border-slate-200 bg-white p-4 shadow-soft" },
        h("div", { className: "text-xs font-medium uppercase tracking-wide text-slate-500" }, stat.label),
        h("div", { className: "mt-2 text-2xl font-semibold text-slate-950" }, stat.value),
      ),
    ),
  );
}

function FilterBar({ filters, setFilters }) {
  const statuses = ["All", "Draft", "Submitted", "Under Review", "Accepted", "Rejected", "Pending Docs"];

  return h(
    "div",
    { className: "rounded border border-slate-200 bg-white p-4 shadow-soft" },
    h(
      "div",
      { className: "grid gap-3 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr]" },
      h(
        "label",
        { className: "relative block" },
        h("span", { className: "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500" }, "Search reference"),
        h(Icon, { name: "search", className: "absolute bottom-3 left-3 h-4 w-4 text-slate-400" }),
        h("input", {
          value: filters.search,
          onChange: (event) => setFilters({ ...filters, search: event.target.value }),
          placeholder: "Reference, type, party code",
          className: "focus-ring w-full rounded border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400",
        }),
      ),
      h(SelectField, {
        label: "Status",
        value: filters.status,
        onChange: (value) => setFilters({ ...filters, status: value }),
        options: statuses,
      }),
      h(Field, {
        label: "From date",
        value: filters.from,
        type: "date",
        onChange: (event) => setFilters({ ...filters, from: event.target.value }),
      }),
      h(Field, {
        label: "To date",
        value: filters.to,
        type: "date",
        onChange: (event) => setFilters({ ...filters, to: event.target.value }),
      }),
    ),
  );
}

function DeclarationsTable({ declarations, openDeclaration }) {
  return h(
    "div",
    { className: "overflow-hidden rounded border border-slate-200 bg-white shadow-soft" },
    h(
      "div",
      { className: "table-scroll overflow-x-auto" },
      h(
        "table",
        { className: "min-w-[920px] w-full text-left text-sm" },
        h(
          "thead",
          { className: "border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500" },
          h("tr", null, ["Reference", "Type", "Direction", "Status", "Date", "Broker / customer", ""].map((head) => h("th", { key: head, className: "px-4 py-3 font-semibold" }, head))),
        ),
        h(
          "tbody",
          { className: "divide-y divide-slate-100" },
          declarations.map((declaration) =>
            h(
              "tr",
              {
                key: declaration.id,
                onClick: () => openDeclaration(declaration),
                className: "cursor-pointer bg-white transition hover:bg-cns-mist/70",
              },
              h("td", { className: "whitespace-nowrap px-4 py-4 font-semibold text-cns-navy" }, declaration.reference),
              h("td", { className: "px-4 py-4 text-slate-700" }, declaration.type),
              h("td", { className: "px-4 py-4 text-slate-600" }, declaration.direction),
              h("td", { className: "whitespace-nowrap px-4 py-4" }, h(StatusBadge, { status: declaration.status })),
              h("td", { className: "whitespace-nowrap px-4 py-4 text-slate-600" }, formatDate(declaration.date)),
              h(
                "td",
                { className: "px-4 py-4 text-slate-600" },
                h("div", { className: "font-medium text-slate-800" }, declaration.broker),
                h("div", { className: "text-xs text-slate-500" }, `${declaration.customer} / ${declaration.partyCode}`),
              ),
              h("td", { className: "px-4 py-4 text-right text-cns-teal" }, h(Icon, { name: "chevron" })),
            ),
          ),
        ),
      ),
    ),
  );
}

function LoadingState() {
  return h(
    "div",
    { className: "rounded border border-slate-200 bg-white p-6 shadow-soft" },
    h("div", { className: "mb-4 h-4 w-48 animate-pulse rounded bg-slate-200" }),
    [1, 2, 3, 4].map((row) =>
      h(
        "div",
        { key: row, className: "mb-3 grid grid-cols-6 gap-4" },
        [1, 2, 3, 4, 5, 6].map((cell) => h("div", { key: cell, className: "h-9 animate-pulse rounded bg-slate-100" })),
      ),
    ),
  );
}

function EmptyState({ activeModule, clearFilters }) {
  return h(
    "div",
    { className: "rounded border border-dashed border-slate-300 bg-white p-10 text-center shadow-soft" },
    h("div", { className: "mx-auto grid h-12 w-12 place-items-center rounded bg-cns-mist text-cns-teal" }, h(Icon, { name: "search" })),
    h("h3", { className: "mt-4 text-lg font-semibold text-slate-950" }, `No ${moduleLabels[activeModule]} declarations match these filters`),
    h("p", { className: "mx-auto mt-2 max-w-md text-sm text-slate-500" }, "Try a broader date range, clear status filtering, or search by a known declaration reference."),
    h("button", { onClick: clearFilters, className: "focus-ring mt-5 rounded border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" }, "Clear filters"),
  );
}

function DeclarationDetail({ declaration, setView, addDocument, activeModule, setActiveModule }) {
  const [uploadedName, setUploadedName] = useState("");

  return h(
    "section",
    { className: "min-h-[calc(100vh-112px)] bg-slate-50" },
    h(
      "div",
      { className: "border-b border-slate-200 bg-white px-5 py-5 sm:px-7" },
      h("button", { onClick: () => { setActiveModule(declaration.module); setView("dashboard"); }, className: "focus-ring mb-4 text-sm font-semibold text-cns-teal hover:text-cns-navy" }, "Back to declarations"),
      h(
        "div",
        { className: "flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between" },
        h("div", null, [
          h("div", { key: "meta", className: "flex flex-wrap items-center gap-2" }, [
            h("span", { key: "module", className: "rounded bg-cns-ink px-2.5 py-1 text-xs font-semibold text-white" }, moduleLabels[declaration.module]),
            h(StatusBadge, { key: "status", status: declaration.status }),
          ]),
          h("h1", { key: "title", className: "mt-3 text-2xl font-semibold text-slate-950" }, declaration.reference),
          h("p", { key: "summary", className: "mt-2 max-w-4xl text-sm leading-6 text-slate-600" }, declaration.summary),
        ]),
        h(
          "div",
          { className: "rounded border border-cns-line bg-cns-mist p-4 text-sm text-cns-navy" },
          h("div", { className: "font-semibold" }, "Broker-owned workflow"),
          h("div", { className: "mt-1 max-w-xs" }, "Portal users can upload documents and view status. Completion, validation, and submission remain with the broker in CDMS."),
        ),
      ),
    ),
    h(
      "div",
      { className: "grid gap-5 p-5 sm:p-7 xl:grid-cols-[1fr_360px]" },
      h(
        "div",
        { className: "space-y-5" },
        h(Timeline, { timeline: declaration.timeline }),
        h(InfoPanel, { declaration }),
        h(
          "div",
          { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
          h("div", { className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, [
            h("div", { key: "text" }, [
              h("h2", { key: "h", className: "text-lg font-semibold text-slate-950" }, "Attached documents"),
              h("p", { key: "p", className: "mt-1 text-sm text-slate-500" }, "Uploads are associated with the declaration and made visible to authorised broker users."),
            ]),
            h(UploadButton, {
              key: "upload",
              onUpload: (fileName) => {
                setUploadedName(fileName);
                addDocument(declaration.id, fileName);
              },
            }),
          ]),
          uploadedName && h("div", { className: "mb-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700" }, `${uploadedName} uploaded successfully`),
          h(DocumentsList, { documents: declaration.documents }),
        ),
      ),
      h(RightRail, { declaration }),
    ),
  );
}

function Timeline({ timeline }) {
  return h(
    "div",
    { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
    h("h2", { className: "text-lg font-semibold text-slate-950" }, "Status progression"),
    h(
      "div",
      { className: "mt-5 grid gap-4 md:grid-cols-5" },
      timeline.map((step, index) =>
        h(
          "div",
          { key: `${step.label}-${index}`, className: "relative" },
          index < timeline.length - 1 && h("div", { className: "absolute left-5 top-5 hidden h-px w-full bg-slate-200 md:block" }),
          h(
            "div",
            { className: "relative z-10 flex items-start gap-3 md:block" },
            h("div", { className: `grid h-10 w-10 shrink-0 place-items-center rounded-full ring-4 ring-white ${step.complete ? "bg-cns-teal text-white" : "bg-slate-200 text-slate-500"}` }, step.complete ? h(Icon, { name: "check" }) : index + 1),
            h("div", { className: "md:mt-3" }, [
              h("div", { key: "l", className: "text-sm font-semibold text-slate-900" }, step.label),
              h("div", { key: "d", className: "mt-1 text-xs text-slate-500" }, step.date),
            ]),
          ),
        ),
      ),
    ),
  );
}

function InfoPanel({ declaration }) {
  const rows = [
    ["Declaration type", declaration.type],
    ["Direction", declaration.direction],
    ["Customer", declaration.customer],
    ["Party record", declaration.partyCode],
    ["Route", declaration.route],
    ["Goods", declaration.goods],
    ["MRN / movement reference", declaration.mrn],
    ["Last updated", declaration.updated],
  ];

  return h(
    "div",
    { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
    h("h2", { className: "text-lg font-semibold text-slate-950" }, "Key declaration information"),
    h(
      "dl",
      { className: "mt-4 grid gap-4 sm:grid-cols-2" },
      rows.map(([label, value]) =>
        h("div", { key: label, className: "rounded border border-slate-100 bg-slate-50 p-3" }, [
          h("dt", { key: "dt", className: "text-xs font-semibold uppercase tracking-wide text-slate-500" }, label),
          h("dd", { key: "dd", className: "mt-1 text-sm font-medium text-slate-900" }, value),
        ]),
      ),
    ),
  );
}

function DocumentsList({ documents }) {
  if (!documents.length) {
    return h(
      "div",
      { className: "rounded border border-dashed border-slate-300 bg-slate-50 p-7 text-center" },
      h("div", { className: "mx-auto grid h-10 w-10 place-items-center rounded bg-white text-slate-500 ring-1 ring-slate-200" }, h(Icon, { name: "file" })),
      h("div", { className: "mt-3 text-sm font-semibold text-slate-800" }, "No documents attached yet"),
      h("div", { className: "mt-1 text-sm text-slate-500" }, "Upload an invoice, packing list, bill of lading, or other supporting file."),
    );
  }

  return h(
    "div",
    { className: "divide-y divide-slate-100 rounded border border-slate-200" },
    documents.map((doc) =>
      h(
        "div",
        { key: `${doc.name}-${doc.date}`, className: "flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between" },
        h(
          "div",
          { className: "flex min-w-0 items-center gap-3" },
          h("div", { className: "grid h-10 w-10 shrink-0 place-items-center rounded bg-cns-mist text-cns-teal" }, h(Icon, { name: "file" })),
          h("div", { className: "min-w-0" }, [
            h("div", { key: "name", className: "truncate text-sm font-semibold text-slate-900" }, doc.name),
            h("div", { key: "meta", className: "text-xs text-slate-500" }, `${doc.type} / ${doc.uploadedBy} / ${doc.date} / ${doc.size}`),
          ]),
        ),
        h("button", { className: "focus-ring flex items-center justify-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" }, h(Icon, { name: "download" }), "Download"),
      ),
    ),
  );
}

function RightRail({ declaration }) {
  return h(
    "aside",
    { className: "space-y-5" },
    h(
      "div",
      { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
      h("h2", { className: "text-lg font-semibold text-slate-950" }, "Access scope"),
      h(
        "div",
        { className: "mt-4 space-y-3 text-sm text-slate-600" },
        h(ScopeItem, { label: "Broker tenancy", value: declaration.broker }),
        h(ScopeItem, { label: "Customer entity", value: declaration.customer }),
        h(ScopeItem, { label: "Linked party record", value: declaration.partyCode }),
        h(ScopeItem, { label: "Portal permissions", value: "View, request CDS draft, upload documents" }),
      ),
    ),
    h(
      "div",
      { className: "rounded border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 shadow-soft" },
      h("div", { className: "font-semibold" }, "Status detail boundary"),
      h("p", { className: "mt-2 leading-6" }, "Raw validation messages, technical error codes, and customs rejection reasoning are not exposed in the portal."),
    ),
  );
}

function ScopeItem({ label, value }) {
  return h("div", { className: "rounded border border-slate-100 bg-slate-50 p-3" }, [
    h("div", { key: "l", className: "text-xs font-semibold uppercase tracking-wide text-slate-500" }, label),
    h("div", { key: "v", className: "mt-1 font-medium text-slate-900" }, value),
  ]);
}

function NewDeclarationFlow({ onCancel, onSubmit }) {
  const [form, setForm] = useState({
    reference: "",
    type: "CDS Import Full Declaration",
    direction: "Import",
    origin: "",
    destination: "",
    goods: "",
    fileName: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    if (!form.reference.trim()) {
      setError("Enter a declaration reference before submitting.");
      return;
    }
    setSubmitted(true);
    window.setTimeout(() => onSubmit({ ...form, reference: form.reference.trim() }), 850);
  }

  return h(
    "section",
    { className: "min-h-[calc(100vh-112px)] bg-slate-50" },
    h(
      "div",
      { className: "border-b border-slate-200 bg-white px-5 py-5 sm:px-7" },
      h("button", { onClick: onCancel, className: "focus-ring mb-4 text-sm font-semibold text-cns-teal hover:text-cns-navy" }, "Back to dashboard"),
      h("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-cns-teal" }, "CDS only"),
      h("h1", { className: "mt-1 text-2xl font-semibold text-slate-950" }, "New CDS Declaration Request"),
      h("p", { className: "mt-2 max-w-3xl text-sm leading-6 text-slate-600" }, "Provide minimal header-level information to create a standard draft in CDMS. Your broker will complete, validate, and submit the declaration."),
    ),
    h(
      "form",
      { onSubmit: submit, className: "grid gap-5 p-5 sm:p-7 xl:grid-cols-[1fr_360px]" },
      h(
        "div",
        { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
        h("div", { className: "grid gap-4 sm:grid-cols-2" }, [
          h(Field, { key: "ref", label: "Declaration reference", value: form.reference, placeholder: "e.g. GBIM-2026-05899", onChange: (event) => update("reference", event.target.value) }),
          h(SelectField, { key: "type", label: "CDS declaration type", value: form.type, onChange: (value) => update("type", value), options: ["CDS Import Full Declaration", "CDS Export Full Declaration", "CDS Simplified Declaration", "CDS Supplementary Declaration"] }),
          h(SelectField, { key: "direction", label: "Direction", value: form.direction, onChange: (value) => update("direction", value), options: ["Import", "Export"] }),
          h(Field, { key: "origin", label: "Origin", value: form.origin, placeholder: "e.g. Rotterdam", onChange: (event) => update("origin", event.target.value) }),
          h(Field, { key: "destination", label: "Destination", value: form.destination, placeholder: "e.g. London Gateway", onChange: (event) => update("destination", event.target.value) }),
          h(Field, { key: "goods", label: "Goods description", value: form.goods, placeholder: "Optional short description", onChange: (event) => update("goods", event.target.value) }),
        ]),
        h(
          "div",
          { className: "mt-5 rounded border border-dashed border-slate-300 bg-slate-50 p-5" },
          h("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, [
            h("div", { key: "text" }, [
              h("div", { key: "h", className: "font-semibold text-slate-900" }, "Supporting document"),
              h("div", { key: "p", className: "mt-1 text-sm text-slate-500" }, form.fileName || "Optional invoice, packing list, or shipment instruction."),
            ]),
            h(UploadButton, { key: "upload", onUpload: (fileName) => update("fileName", fileName), label: "Attach file" }),
          ]),
        ),
        error && h("div", { className: "mt-4 rounded border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700" }, error),
        submitted && h("div", { className: "mt-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700" }, "Draft created - your broker will complete this"),
        h(
          "div",
          { className: "mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end" },
          h("button", { type: "button", onClick: onCancel, className: "focus-ring rounded border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50" }, "Cancel"),
          h("button", { type: "submit", className: "focus-ring rounded bg-cns-teal px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-cns-navy" }, submitted ? "Creating draft..." : "Submit request"),
        ),
      ),
      h(
        "aside",
        { className: "space-y-5" },
        h(
          "div",
          { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
          h("h2", { className: "text-lg font-semibold text-slate-950" }, "What happens next"),
          h(
            "ol",
            { className: "mt-4 space-y-3 text-sm text-slate-600" },
            ["A draft CDS declaration is created in CDMS.", "The broker is notified and owns completion.", "Status updates appear in this workspace.", "You can continue uploading supporting documents."].map((item, index) =>
              h("li", { key: item, className: "flex gap-3" }, h("span", { className: "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cns-mist text-xs font-bold text-cns-teal" }, index + 1), h("span", null, item)),
            ),
          ),
        ),
        h(
          "div",
          { className: "rounded border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 shadow-soft" },
          h("div", { className: "font-semibold" }, "Phase 1 scope"),
          h("p", { className: "mt-2 leading-6" }, "Transit and S&S request creation is excluded. Portal users cannot amend, validate, or submit declarations."),
        ),
      ),
    ),
  );
}

function ReportingPage() {
  const [template, setTemplate] = useState("Declaration status summary");
  const [exported, setExported] = useState(false);

  return h(
    "section",
    { className: "min-h-[calc(100vh-112px)] bg-slate-50" },
    h(
      "div",
      { className: "border-b border-slate-200 bg-white px-5 py-5 sm:px-7" },
      h("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-cns-teal" }, "Customer-scoped reporting"),
      h("h1", { className: "mt-1 text-2xl font-semibold text-slate-950" }, "Reports"),
      h("p", { className: "mt-2 max-w-3xl text-sm leading-6 text-slate-600" }, "Report templates are exposed from the broker reporting suite and filtered to the linked party records for this portal account."),
    ),
    h(
      "div",
      { className: "space-y-5 p-5 sm:p-7" },
      h(
        "div",
        { className: "rounded border border-slate-200 bg-white p-5 shadow-soft" },
        h("div", { className: "grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_auto]" }, [
          h(SelectField, { key: "template", label: "Report template", value: template, onChange: setTemplate, options: ["Declaration status summary", "Accepted declarations", "Document completeness", "Monthly import/export activity"] }),
          h(SelectField, { key: "module", label: "Module", value: "All modules", onChange: () => {}, options: ["All modules", "CDS", "Transit", "S&S"] }),
          h(Field, { key: "from", label: "From date", value: "2026-05-01", type: "date", readOnly: true }),
          h(Field, { key: "to", label: "To date", value: "2026-05-12", type: "date", readOnly: true }),
          h("div", { key: "button", className: "flex items-end" }, h("button", { onClick: () => setExported(true), className: "focus-ring flex w-full items-center justify-center gap-2 rounded bg-cns-teal px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-cns-navy" }, h(Icon, { name: "download" }), "Export")),
        ]),
        exported && h("div", { className: "mt-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700" }, `${template} exported for WCLGB001 scope`),
      ),
      h(
        "div",
        { className: "overflow-hidden rounded border border-slate-200 bg-white shadow-soft" },
        h("div", { className: "border-b border-slate-200 px-5 py-4" }, [
          h("h2", { key: "h", className: "text-lg font-semibold text-slate-950" }, template),
          h("p", { key: "p", className: "mt-1 text-sm text-slate-500" }, "Showing declarations associated with Westport Components Ltd only."),
        ]),
        h(
          "div",
          { className: "table-scroll overflow-x-auto" },
          h(
            "table",
            { className: "min-w-[760px] w-full text-left text-sm" },
            h("thead", { className: "border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500" }, h("tr", null, ["Reference", "Module", "Direction", "Status", "Date", "Documents"].map((head) => h("th", { key: head, className: "px-4 py-3 font-semibold" }, head)))),
            h("tbody", { className: "divide-y divide-slate-100" }, reportRows.map((row) => h("tr", { key: row.reference }, [
              h("td", { key: "reference", className: "px-4 py-4 font-semibold text-cns-navy" }, row.reference),
              h("td", { key: "module", className: "px-4 py-4 text-slate-600" }, row.module),
              h("td", { key: "direction", className: "px-4 py-4 text-slate-600" }, row.direction),
              h("td", { key: "status", className: "px-4 py-4" }, h(StatusBadge, { status: row.status })),
              h("td", { key: "date", className: "px-4 py-4 text-slate-600" }, row.date),
              h("td", { key: "docs", className: "px-4 py-4 text-slate-600" }, row.docs),
            ]))),
          ),
        ),
      ),
    ),
  );
}

function AdminPage({ users, setUsers, addUser }) {
  return h(
    "section",
    { className: "min-h-[calc(100vh-112px)] bg-slate-50" },
    h(
      "div",
      { className: "border-b border-slate-200 bg-white px-5 py-5 sm:px-7" },
      h(
        "div",
        { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" },
        h("div", null, [
          h("p", { key: "e", className: "text-xs font-semibold uppercase tracking-[0.2em] text-cns-teal" }, "Broker administration"),
          h("h1", { key: "h", className: "mt-1 text-2xl font-semibold text-slate-950" }, "Access management"),
          h("p", { key: "p", className: "mt-2 max-w-3xl text-sm leading-6 text-slate-600" }, "Provision portal users and link them to customer party records. This simulated view demonstrates broker-controlled onboarding and offboarding."),
        ]),
        h("button", { onClick: addUser, className: "focus-ring flex items-center justify-center gap-2 rounded bg-cns-teal px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-cns-navy" }, h(Icon, { name: "plus" }), "Add portal user"),
      ),
    ),
    h(
      "div",
      { className: "grid gap-5 p-5 sm:p-7 xl:grid-cols-[1fr_420px]" },
      h(
        "div",
        { className: "rounded border border-slate-200 bg-white shadow-soft" },
        h("div", { className: "border-b border-slate-200 px-5 py-4" }, h("h2", { className: "text-lg font-semibold text-slate-950" }, "Portal users")),
        h(
          "div",
          { className: "divide-y divide-slate-100" },
          users.map((user, index) =>
            h(
              "div",
              { key: `${user.email}-${index}`, className: "grid gap-4 p-5 lg:grid-cols-[1fr_auto]" },
              h("div", null, [
                h("div", { key: "name", className: "flex flex-wrap items-center gap-2" }, [
                  h("span", { key: "n", className: "font-semibold text-slate-950" }, user.name),
                  h("span", { key: "s", className: `rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${user.status === "Active" ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-100 text-slate-600 ring-slate-200"}` }, user.status),
                ]),
                h("div", { key: "email", className: "mt-1 text-sm text-slate-500" }, user.email),
                h("div", { key: "meta", className: "mt-2 text-sm text-slate-600" }, `${user.role} / Party records ${user.parties} / Last login ${user.lastLogin}`),
              ]),
              h(
                "div",
                { className: "flex flex-wrap items-center gap-2" },
                h("button", { className: "focus-ring flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" }, h(Icon, { name: "edit" }), "Edit"),
                h(
                  "button",
                  {
                    onClick: () =>
                      setUsers((current) =>
                        current.map((candidate, candidateIndex) =>
                          candidateIndex === index ? { ...candidate, status: candidate.status === "Active" ? "Inactive" : "Active" } : candidate,
                        ),
                      ),
                    className: "focus-ring rounded border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50",
                  },
                  user.status === "Active" ? "Deactivate" : "Activate",
                ),
              ),
            ),
          ),
        ),
      ),
      h(
        "aside",
        { className: "rounded border border-slate-200 bg-white shadow-soft" },
        h("div", { className: "border-b border-slate-200 px-5 py-4" }, h("h2", { className: "text-lg font-semibold text-slate-950" }, "Linked party records")),
        h(
          "div",
          { className: "divide-y divide-slate-100" },
          partiesSeed.map((party) =>
            h(
              "div",
              { key: party.code, className: "p-5" },
              h("div", { className: "flex items-center justify-between gap-3" }, [
                h("div", { key: "name", className: "font-semibold text-slate-950" }, party.name),
                h("span", { key: "region", className: "rounded bg-cns-mist px-2.5 py-1 text-xs font-semibold text-cns-teal" }, party.region),
              ]),
              h("div", { className: "mt-1 text-sm text-slate-500" }, party.code),
              h("div", { className: "mt-3 rounded bg-slate-50 p-3 text-sm text-slate-600" }, `${party.roles} / ${party.users} linked users`),
            ),
          ),
        ),
      ),
    ),
  );
}

function Field({ label, value, onChange, placeholder, type = "text", readOnly = false }) {
  return h(
    "label",
    { className: "block" },
    h("span", { className: "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500" }, label),
    h("input", {
      value,
      onChange,
      placeholder,
      type,
      readOnly,
      className: `focus-ring w-full rounded border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 ${readOnly ? "cursor-default bg-slate-50" : ""}`,
    }),
  );
}

function SelectField({ label, value, onChange, options }) {
  return h(
    "label",
    { className: "block" },
    h("span", { className: "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500" }, label),
    h(
      "select",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "focus-ring w-full rounded border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900",
      },
      options.map((option) => h("option", { key: option, value: option }, option)),
    ),
  );
}

function UploadButton({ onUpload, label = "Upload document" }) {
  const inputId = useMemo(() => `upload-${Math.random().toString(36).slice(2)}`, []);
  return h(
    "label",
    { htmlFor: inputId, className: "focus-ring inline-flex cursor-pointer items-center justify-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" },
    h(Icon, { name: "upload" }),
    label,
    h("input", {
      id: inputId,
      className: "hide-native-file",
      type: "file",
      onChange: (event) => {
        const file = event.target.files && event.target.files[0];
        if (file) onUpload(file.name);
        event.target.value = "";
      },
    }),
  );
}

function StatusBadge({ status }) {
  return h("span", { className: `inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[status] || statusStyles.Draft}` }, status);
}

function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

createRoot(document.getElementById("root")).render(h(App));
