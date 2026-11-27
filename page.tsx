"use client";

import React, { useState, useMemo } from "react";
import {
  Sparkles,
  GraduationCap,
  Award,
  ArrowUpDown,
  Plus,
  Trash2,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Search,
  MapPin,
  Building2,
  ShieldCheck,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  Users,
  X,
} from "lucide-react";

type CollegeOption = {
  id: string;
  code: string;
  courseCode: string;
  college: string;
  branch: string;
  city: string;
  type: "Autonomous" | "Aided" | "Unaided Private" | "Government";
  cutoffs: Record<string, number>;
  fee: string;
  snqAvailable: boolean;
  scholarships: string[];
  insiderNote: string;
  hostelCost: string;
};

type Scholarship = {
  id: string;
  name: string;
  provider: string;
  amount: string;
  categories: string[];
  maxIncome: number;
  minMarks: number;
  deadline: string;
  tag: string;
};

const MOCK_COLLEGES: CollegeOption[] = [
  {
    id: "rvce-cs",
    code: "E005",
    courseCode: "CS",
    college: "R.V. College of Engineering (RVCE)",
    branch: "Computer Science & Engineering",
    city: "Bengaluru",
    type: "Unaided Private",
    cutoffs: { GM: 420, "2A": 890, "3A": 610, "3B": 680, SC: 3800, ST: 4500 },
    fee: "₹1,07,000 / yr",
    snqAvailable: true,
    scholarships: ["SNQ Waiver", "SSP Post-Matric", "Reliance Foundation"],
    insiderNote: "Top placements in Karnataka; strict 85% attendance & heavy lab schedule.",
    hostelCost: "₹1.35L / yr (Campus)",
  },
  {
    id: "bmsce-cs",
    code: "E003",
    courseCode: "CS",
    college: "B.M.S. College of Engineering (BMSCE - Aided)",
    branch: "Computer Science & Engineering",
    city: "Bengaluru",
    type: "Aided",
    cutoffs: { GM: 1350, "2A": 2400, "3A": 1750, "3B": 1820, SC: 8200, ST: 9500 },
    fee: "₹42,500 / yr",
    snqAvailable: true,
    scholarships: ["SSP Post-Matric", "Vidyasiri", "Sitaram Jindal"],
    insiderNote: "Bull Temple Road prime location, chill academic culture, strong coding clubs.",
    hostelCost: "₹8,500–₹11,000 / mo (PGs)",
  },
  {
    id: "msrit-is",
    code: "E009",
    courseCode: "IS",
    college: "M.S. Ramaiah Institute of Technology (MSRIT)",
    branch: "Information Science & Engineering",
    city: "Bengaluru",
    type: "Unaided Private",
    cutoffs: { GM: 2150, "2A": 3600, "3A": 2700, "3B": 2850, SC: 11500, ST: 13200 },
    fee: "₹1,07,000 / yr",
    snqAvailable: true,
    scholarships: ["SNQ Waiver", "SSP Post-Matric", "Pragati (Girls)"],
    insiderNote: "ISE & CSE get identical placement opportunities; Mathikere has great food & PGs.",
    hostelCost: "₹7,500–₹10,500 / mo (PGs)",
  },
  {
    id: "pes-rr-cs",
    code: "E141",
    courseCode: "CS",
    college: "PES University (Ring Road Campus)",
    branch: "Computer Science & Engineering",
    city: "Bengaluru",
    type: "Unaided Private",
    cutoffs: { GM: 1480, "2A": 2650, "3A": 1920, "3B": 2050, SC: 9400, ST: 11000 },
    fee: "₹1,07,000 / yr",
    snqAvailable: true,
    scholarships: ["SNQ Waiver", "SSP Post-Matric"],
    insiderNote: "Fast-paced relative grading, great hackathon culture & tier-1 product placements.",
    hostelCost: "₹1.45L / yr",
  },
  {
    id: "dsce-cs",
    code: "E012",
    courseCode: "CS",
    college: "Dayananda Sagar College of Engineering (DSCE)",
    branch: "Computer Science & Engineering",
    city: "Bengaluru",
    type: "Autonomous",
    cutoffs: { GM: 5800, "2A": 8400, "3A": 6700, "3B": 7100, SC: 22000, ST: 26500 },
    fee: "₹1,07,000 / yr",
    snqAvailable: true,
    scholarships: ["SNQ Waiver", "SSP Post-Matric", "Sitaram Jindal"],
    insiderNote: "Huge Kumaraswamy Layout campus; active fests & solid mid-to-high tier IT placements.",
    hostelCost: "₹7,000–₹9,500 / mo (PGs)",
  },
  {
    id: "bit-ai",
    code: "E007",
    courseCode: "AI",
    college: "Bangalore Institute of Technology (BIT)",
    branch: "Artificial Intelligence & Machine Learning",
    city: "Bengaluru",
    type: "Unaided Private",
    cutoffs: { GM: 8400, "2A": 11800, "3A": 9600, "3B": 10200, SC: 31000, ST: 35000 },
    fee: "₹1,07,000 / yr",
    snqAvailable: true,
    scholarships: ["SNQ Waiver", "SSP Post-Matric", "Vidyasiri"],
    insiderNote: "Compact VV Puram campus right next to National College Metro; zero commute stress.",
    hostelCost: "₹7,500–₹9,000 / mo (PGs)",
  },
  {
    id: "nie-cs",
    code: "E022",
    courseCode: "CS",
    college: "The National Institute of Engineering (NIE)",
    branch: "Computer Science & Engineering",
    city: "Mysuru",
    type: "Aided",
    cutoffs: { GM: 6200, "2A": 9100, "3A": 7300, "3B": 7600, SC: 24500, ST: 28000 },
    fee: "₹42,500 / yr",
    snqAvailable: true,
    scholarships: ["SSP Post-Matric", "Vidyasiri", "Sitaram Jindal"],
    insiderNote: "Peaceful Mysuru lifestyle, low living cost, strong alumni network in Bengaluru.",
    hostelCost: "₹5,500–₹7,500 / mo",
  },
];

const MOCK_SCHOLARSHIPS: Scholarship[] = [
  {
    id: "snq",
    name: "Supernumerary Quota (SNQ) Tuition Waiver",
    provider: "KEA / Government of Karnataka",
    amount: "Up to ₹75,000 / yr saved (Pay only ~₹28k college fee)",
    categories: ["GM", "2A", "3A", "3B", "SC", "ST"],
    maxIncome: 800000,
    minMarks: 60,
    deadline: "Selected during KCET Option Entry",
    tag: "Direct Fee Waiver",
  },
  {
    id: "ssp",
    name: "SSP Post-Matric Scholarship",
    provider: "State Scholarship Portal, Karnataka",
    amount: "Full / Partial Fee Reimbursement + Maintenance",
    categories: ["2A", "3A", "3B", "SC", "ST"],
    maxIncome: 250000,
    minMarks: 50,
    deadline: "Nov – Jan (Post Admission)",
    tag: "Most Popular",
  },
  {
    id: "vidyasiri",
    name: "Vidyasiri Food & Accommodation Scheme",
    provider: "Backward Classes Welfare Dept, Karnataka",
    amount: "₹15,000 / yr (₹1,500/month for 10 months)",
    categories: ["2A", "3A", "3B"],
    maxIncome: 250000,
    minMarks: 50,
    deadline: "December 2026",
    tag: "Hostel / PG Support",
  },
  {
    id: "jindal",
    name: "Sitaram Jindal Foundation Scholarship",
    provider: "Sitaram Jindal Foundation (Bengaluru)",
    amount: "₹24,000 – ₹38,400 / yr",
    categories: ["GM", "2A", "3A", "3B", "SC", "ST"],
    maxIncome: 400000,
    minMarks: 65,
    deadline: "Open Year-Round",
    tag: "All Categories",
  },
  {
    id: "pragati",
    name: "AICTE Pragati Scholarship for Girls",
    provider: "AICTE / Govt. of India",
    amount: "₹50,000 / yr for 4 years",
    categories: ["GM", "2A", "3A", "3B", "SC", "ST"],
    maxIncome: 800000,
    minMarks: 60,
    deadline: "October – December",
    tag: "Women in Tech",
  },
];

export default function VKnowMentorsApp() {
  const [activeTab, setActiveTab] = useState<"builder" | "scholarships">("builder");
  const [rank, setRank] = useState<number>(6075);
  const [category, setCategory] = useState<string>("GM");
  const [cityFilter, setCityFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "rvce-cs",
    "bmsce-cs",
    "msrit-is",
    "dsce-cs",
  ]);
  const [showExportModal, setShowExportModal] = useState(false);

  // Scholarship Matcher State
  const [scholCategory, setScholCategory] = useState<string>("GM");
  const [scholIncome, setScholIncome] = useState<number>(350000);
  const [scholMarks, setScholMarks] = useState<number>(92);

  const getTag = (cutoff: number, userRank: number) => {
    const ratio = cutoff / Math.max(userRank, 1);
    if (ratio >= 1.15) {
      return {
        label: "Safe",
        tier: 3,
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dotClass: "bg-emerald-500",
      };
    }
    if (ratio >= 0.85) {
      return {
        label: "Target",
        tier: 2,
        badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
        dotClass: "bg-amber-500",
      };
    }
    return {
      label: "Dream",
      tier: 1,
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      dotClass: "bg-rose-500",
    };
  };

  const filteredColleges = useMemo(() => {
    return MOCK_COLLEGES.filter((item) => {
      const matchesCity = cityFilter === "ALL" || item.city === cityFilter;
      const matchesSearch =
        item.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCity && matchesSearch;
    });
  }, [cityFilter, searchQuery]);

  const selectedColleges = useMemo(() => {
    return selectedIds
      .map((id) => MOCK_COLLEGES.find((c) => c.id === id))
      .filter(Boolean) as CollegeOption[];
  }, [selectedIds]);

  const hasOrderMistake = useMemo(() => {
    let highestTierSeen = 0;
    for (const col of selectedColleges) {
      const cutoff = col.cutoffs[category] ?? col.cutoffs["GM"];
      const tier = getTag(cutoff, rank).tier;
      if (tier < highestTierSeen) return true;
      highestTierSeen = Math.max(highestTierSeen, tier);
    }
    return false;
  }, [selectedColleges, category, rank]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= selectedIds.length) return;
    const copy = [...selectedIds];
    const [removed] = copy.splice(index, 1);
    copy.splice(newIndex, 0, removed);
    setSelectedIds(copy);
  };

  const smartAutoSort = () => {
    const sorted = [...selectedIds].sort((a, b) => {
      const colA = MOCK_COLLEGES.find((c) => c.id === a)!;
      const colB = MOCK_COLLEGES.find((c) => c.id === b)!;
      const cutA = colA.cutoffs[category] ?? colA.cutoffs["GM"];
      const cutB = colB.cutoffs[category] ?? colB.cutoffs["GM"];
      return cutA - cutB; // Tougher cutoffs (Dream) first -> Safer cutoffs last
    });
    setSelectedIds(sorted);
  };

  const matchedScholarships = useMemo(() => {
    return MOCK_SCHOLARSHIPS.filter(
      (s) =>
        s.categories.includes(scholCategory) &&
        scholIncome <= s.maxIncome &&
        scholMarks >= s.minMarks
    );
  }, [scholCategory, scholIncome, scholMarks]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Glassmorphic Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-200">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  VKnow Mentors
                </span>
                <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 sm:inline-block">
                  ವಿನೋ ಮೆಂಟರ್ಸ್
                </span>
              </div>
              <p className="text-xs text-slate-500">
                One Platform. Every KCET Choice.
              </p>
            </div>
          </div>

          {/* Primary Navigation Switcher */}
          <nav className="flex items-center rounded-xl bg-slate-100 p-1">
            <button
              onClick={() => setActiveTab("builder")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                activeTab === "builder"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Option Entry & Predictor</span>
            </button>
            <button
              onClick={() => setActiveTab("scholarships")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                activeTab === "scholarships"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Award className="h-4 w-4" />
              <span>Scholarships Hub</span>
            </button>
          </nav>
        </div>
      </header>

      {activeTab === "builder" ? (
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          {/* Student Rank & Category Control Bar */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Your KCET Rank
                </label>
                <input
                  type="number"
                  value={rank}
                  onChange={(e) => setRank(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base font-bold tabular-nums text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Reservation Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white"
                >
                  <option value="GM">GM (General Merit)</option>
                  <option value="2A">Category 2A</option>
                  <option value="3A">Category 3A</option>
                  <option value="3B">Category 3B</option>
                  <option value="SC">Category SC</option>
                  <option value="ST">Category ST</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  City / Region
                </label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white"
                >
                  <option value="ALL">All Karnataka</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mysuru">Mysuru</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Search College or Code
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="RVCE, E003, CSE..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3.5 pl-10 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Two-Pane Workspace: Left Predictor Feed | Right Option Entry Priority Builder */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT PANE: College Explorer & Insider Reality */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Eligible Colleges & Cutoffs ({filteredColleges.length})
                </h2>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-rose-700">
                    Dream
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                    Target
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">
                    Safe
                  </span>
                </div>
              </div>

              {filteredColleges.map((item) => {
                const cutoff = item.cutoffs[category] ?? item.cutoffs["GM"];
                const status = getTag(cutoff, rank);
                const isAdded = selectedIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                            {item.code} • {item.courseCode}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.badgeClass}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`} />
                            {status.label}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {item.type}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900">
                          {item.college}
                        </h3>
                        <p className="text-sm font-medium text-indigo-600">
                          {item.branch}
                        </p>
                      </div>

                      <button
                        onClick={() => toggleSelect(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                          isAdded
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                            : "bg-indigo-600 text-white shadow-xs hover:bg-indigo-700"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Added (#{selectedIds.indexOf(item.id) + 1})
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            Add to List
                          </>
                        )}
                      </button>
                    </div>

                    {/* Metrics Row */}
                    <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3">
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          {category} Closing Rank
                        </p>
                        <p className="text-sm font-bold tabular-nums text-slate-900">
                          {cutoff.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          KEA Tuition Fee
                        </p>
                        <p className="text-sm font-bold tabular-nums text-slate-900">
                          {item.fee}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Hostel / PG Est.
                        </p>
                        <p className="text-sm font-semibold text-slate-700">
                          {item.hostelCost}
                        </p>
                      </div>
                    </div>

                    {/* Senior Insider Reality Box */}
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-indigo-100/80 bg-indigo-50/40 px-3 py-2 text-xs text-slate-700">
                      <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
                      <span>
                        <strong className="font-semibold text-indigo-950">
                          Senior Reality:
                        </strong>{" "}
                        {item.insiderNote}
                      </span>
                    </div>

                    {/* Embedded Scholarship Alert Link */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.scholarships.map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => setActiveTab("scholarships")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        View matching scholarships
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT PANE: Interactive Option Entry Sandbox */}
            <div className="lg:col-span-5">
              <div className="sticky top-22 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Your Option Entry List ({selectedColleges.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Order matters: place Dream choices at #1
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={smartAutoSort}
                      title="Auto-sort Dream -> Target -> Safe"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      <ArrowUpDown className="h-3.5 w-3.5" />
                      Smart Order
                    </button>
                    <button
                      onClick={() => setShowExportModal(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      KEA Sheet
                    </button>
                  </div>
                </div>

                {/* Live Strategy Validator Warning */}
                {hasOrderMistake && (
                  <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <div>
                      <p className="font-bold">Priority Order Warning</p>
                      <p className="mt-0.5 text-amber-800">
                        You placed a safer option above a tougher cutoff college. Click{" "}
                        <button
                          onClick={smartAutoSort}
                          className="font-bold underline"
                        >
                          Smart Order
                        </button>{" "}
                        so KEA allots your best possible seat first.
                      </p>
                    </div>
                  </div>
                )}

                {/* Priority List Items */}
                <div className="mt-4 max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
                  {selectedColleges.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                      Click <strong>+ Add to List</strong> on any college to build your KEA priority order.
                    </div>
                  ) : (
                    selectedColleges.map((col, idx) => {
                      const cutoff = col.cutoffs[category] ?? col.cutoffs["GM"];
                      const status = getTag(cutoff, rank);

                      return (
                        <div
                          key={col.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:bg-white hover:shadow-xs"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold tabular-nums text-white">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[11px] font-bold text-slate-500">
                                  {col.code}-{col.courseCode}
                                </span>
                                <span
                                  className={`rounded-full border px-2 py-0.2 text-[10px] font-semibold ${status.badgeClass}`}
                                >
                                  {status.label}
                                </span>
                              </div>
                              <p className="truncate text-xs font-bold text-slate-900">
                                {col.college}
                              </p>
                              <p className="truncate text-[11px] text-slate-600">
                                {col.branch}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => moveItem(idx, -1)}
                              disabled={idx === 0}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => moveItem(idx, 1)}
                              disabled={idx === selectedColleges.length - 1}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => toggleSelect(col.id)}
                              className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* DEDICATED SEPARATE SCHOLARSHIPS HUB SECTION */
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Karnataka & National Engineering Aid
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  VKnow Scholarships Hub
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-indigo-100">
                  Match your category, annual family income, and 2nd PUC percentage to unlock SNQ waivers, SSP Post-Matric, Vidyasiri, and private grants.
                </p>
              </div>
              <button
                onClick={() => setActiveTab("builder")}
                className="self-start rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50 sm:self-center"
              >
                ← Back to Option Entry
              </button>
            </div>
          </div>

          {/* 3-Question Scholarship Matcher Filter */}
          <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Category
              </label>
              <select
                value={scholCategory}
                onChange={(e) => setScholCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
              >
                <option value="GM">GM (General Merit)</option>
                <option value="2A">Category 2A</option>
                <option value="3A">Category 3A</option>
                <option value="3B">Category 3B</option>
                <option value="SC">Category SC</option>
                <option value="ST">Category ST</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Annual Family Income (₹)
              </label>
              <select
                value={scholIncome}
                onChange={(e) => setScholIncome(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
              >
                <option value={150000}>Below ₹2.5 Lakhs</option>
                <option value={350000}>₹2.5 Lakhs – ₹4 Lakhs</option>
                <option value={700000}>₹4 Lakhs – ₹8 Lakhs (SNQ Eligible)</option>
                <option value={1200000}>Above ₹8 Lakhs</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                2nd PUC / 12th Percentage (%)
              </label>
              <input
                type="number"
                value={scholMarks}
                onChange={(e) => setScholMarks(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold tabular-nums text-slate-900"
              />
            </div>
          </div>

          {/* Matched Scholarship Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {matchedScholarships.map((sch) => (
              <div
                key={sch.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-indigo-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {sch.tag}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Deadline: {sch.deadline}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {sch.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    {sch.provider}
                  </p>
                  <div className="mt-4 rounded-xl bg-indigo-50/70 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Financial Benefit
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-indigo-950">
                      {sch.amount}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span>
                    Max Income: <strong>₹{(sch.maxIncome / 100000).toFixed(1)}L</strong>
                  </span>
                  <span>
                    Min Marks: <strong>{sch.minMarks}%</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* KEA Official Format Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  KEA Option Entry Reference Sheet
                </h3>
                <p className="text-xs text-slate-500">
                  Use these exact College & Course codes on the official KEA portal
                </p>
              </div>
              <button
                onClick={() => setShowExportModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-bold">Priority</th>
                    <th className="px-3 py-2.5 font-bold">College Code</th>
                    <th className="px-3 py-2.5 font-bold">Course</th>
                    <th className="px-3 py-2.5 font-bold">College Name</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedColleges.map((c, index) => (
                    <tr key={c.id}>
                      <td className="px-3 py-2.5 font-bold tabular-nums text-indigo-600">
                        #{index + 1}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold">
                        {c.code}
                      </td>
                      <td className="px-3 py-2.5 font-mono">{c.courseCode}</td>
                      <td className="px-3 py-2.5 font-medium text-slate-800">
                        {c.college} — {c.branch}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Printer className="h-4 w-4" />
                Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
