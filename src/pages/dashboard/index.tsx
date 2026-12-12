
import React, { useState } from "react";
import {
  Users,
  ArrowLeftRight,
  MessageSquare,
  PhoneCall,
  Search,
  FileSpreadsheet,
  Plus,
  Bell,
  ShieldCheck,
  TrendingUp,
  Calendar,
  RefreshCw,
  Send,
  CheckCircle2,
  AlertTriangle,
  FileText,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  Wallet,
  Store,
  Clock,
  MoreHorizontal,
} from "lucide-react";

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterAction, setFilterAction] = useState("Barcha amallar");
  const [period, setPeriod] = useState("Bugun");
  const [search, setSearch] = useState("");

  const operations = [
    { id: 1, name: "Anvar Soliyev", phone: "+998 90 876-54-32", type: "Oziq-ovqat", date: "Bugun 15:47", action: "Qarz berildi", amount: "-450,000 so'm", status: "Qoldiqda", statusColor: "bg-orange-100 text-orange-700" },
    { id: 2, name: "Murod aka (Usta)", phone: "+998 93 112-33-31", type: "To'liq qaytarish", date: "Bugun 14:10", action: "Qaytarildi (Kirim)", amount: "+1,280,000 so'm", status: "Yopildi", statusColor: "bg-emerald-100 text-emerald-700" },
    { id: 3, name: "Rustam Qosimov", phone: "+998 90 123-46-67", type: "Katta savdo", date: "21 Mart", action: "Nasiya", amount: "-4,880,000 so'm", status: "Muddati o'tgan", statusColor: "bg-rose-100 text-rose-700" },
    { id: 4, name: "Nodira opa", phone: "+998 91 987-46-43", type: "Kiyim-kechak", date: "Bugun 11:05", action: "Qisman to'lov", amount: "+150,000 so'm", status: "Qoldiqda", statusColor: "bg-orange-100 text-orange-700" },
    { id: 5, name: "Sardor Milliy Taomlar", phone: "+998 98 644-12-89", type: "Yog', un, mahsulot", date: "Bugun 09:18", action: "Qarz berildi", amount: "-1,650,000 so'm", status: "Qoldiqda", statusColor: "bg-orange-100 text-orange-700" },
  ];

  const topDebtors = [
    { rank: 1, name: "Rustam Qosimov", amount: "4,880,000 so'm", phone: "+998 90 123-46-67", days: "5 kun qoldi" },
    { rank: 2, name: "Jamshid Karimov", amount: "2,250,000 so'm", phone: "+998 93 656-78-90", days: "3 kun qoldi" },
    { rank: 3, name: "Malika Umarova", amount: "2,100,000 so'm", phone: "+998 97 759-00-23", days: "Muddati keldi" },
    { rank: 4, name: "Farrux Xoliqov", amount: "1,850,000 so'm", phone: "+998 99 220-44-09", days: "3 kundan keyin" },
    { rank: 5, name: "Otabek Jo'rayev", amount: "1,500,000 so'm", phone: "+998 91 654-98-72", days: "Kechikkan" },
  ];

  const weeklyChart = [
    { day: "Dush", qarz: 65, tolov: 45 },
    { day: "Sesh", qarz: 40, tolov: 60 },
    { day: "Chor", qarz: 80, tolov: 50 },
    { day: "Pay", qarz: 55, tolov: 75 },
    { day: "Jum", qarz: 90, tolov: 65 },
    { day: "Shan", qarz: 70, tolov: 40 },
    { day: "Yak", qarz: 50, tolov: 30 },
  ];

  const filteredOperations = operations.filter((op) => {
    const matchesSearch =
      op.name.toLowerCase().includes(search.toLowerCase()) ||
      op.phone.includes(search);

    const matchesFilter =
      filterAction === "Barcha amallar" ||
      (filterAction === "Qaytarildi" && op.action.includes("Qaytarildi")) ||
      (filterAction === "Nasiya berildi" && op.action.includes("Qarz"));

    return matchesSearch && matchesFilter;
  });

  const StatCard = ({
    title,
    amount,
    icon: Icon,
    color,
    bg,
    footer,
    sub,
  }: any) => (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase leading-4 tracking-wide text-slate-400 sm:text-xs">
            {title}
          </p>
          <h3 className={`mt-2 break-words text-lg font-black sm:text-2xl ${color}`}>
            {amount}
          </h3>
          <p className="text-[11px] text-slate-400">so'm</p>
        </div>
        <div className={`shrink-0 rounded-xl p-2 ${bg}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-semibold text-slate-600 sm:text-xs">
            {footer}
          </span>
          <span className="text-[10px] text-slate-400 sm:text-xs">
            {sub}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-w-0 bg-slate-50 font-sans text-slate-800">
      <div className="mx-auto w-full max-w-[1600px] min-w-0 space-y-4 p-3 sm:space-y-5 sm:p-4 lg:space-y-6 lg:p-6">

        {/* SALOMLASHUV VA SANA */}
        <section className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
                Real vaqt rejimi
              </span>
              <span className="text-[11px] text-slate-400">
                Bugungi faoliyat
              </span>
            </div>
            <h1 className="text-xl font-black leading-tight text-slate-900 sm:text-2xl">
              Assalomu alaykum! 👋
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Do'koningizning moliyaviy holati va nasiya daftari nazorati.
            </p>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <div className="flex rounded-xl bg-slate-100 p-1">
              {["Bugun", "Hafta", "Oy"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    period === item
                      ? "bg-white text-emerald-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
              <Calendar size={15} className="text-emerald-600" />
              14 Aprel, 2026
            </div>
          </div>
        </section>

        {/* STATISTIKA */}
        <section className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
          <StatCard
            title="Jami nasiyalar"
            amount="48,650,000"
            icon={Users}
            color="text-slate-900"
            bg="bg-slate-100 text-slate-700"
            footer="+4.2% o'sish"
            sub="12 mijoz"
          />
          <StatCard
            title="Muddati o'tgan"
            amount="9,420,000"
            icon={AlertTriangle}
            color="text-rose-600"
            bg="bg-rose-50 text-rose-600"
            footer="28 ta kechikkan"
            sub="Diqqat!"
          />
          <StatCard
            title="Bugungi to'lov"
            amount="3,200,000"
            icon={CheckCircle2}
            color="text-emerald-600"
            bg="bg-emerald-50 text-emerald-600"
            footer="12 ta to'lov"
            sub="Reja: 80%"
          />
          <StatCard
            title="Sof kirim-chiqim"
            amount="+5,840,000"
            icon={ArrowLeftRight}
            color="text-blue-600"
            bg="bg-blue-50 text-blue-600"
            footer="Kirim: 8.2M"
            sub="Chiqim: 2.36M"
          />
        </section>

        {/* TELEGRAM BOT */}
        <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-emerald-900 p-4 text-white shadow-lg sm:p-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="shrink-0 rounded-xl bg-emerald-800 p-3 text-emerald-300">
              <Send size={21} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold">Telegram Bot holati</h3>
                <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                  Faol
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-emerald-200/80 sm:text-xs">
                Kechikkan nasiyalar uchun avtomatik eslatma vaqti: 18:00
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 xl:w-auto">
            <button className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-800 px-2 py-2.5 text-[10px] font-bold transition hover:bg-emerald-700 sm:text-xs">
              <FileText size={15} />
              Hisobot
            </button>
            <button className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-800 px-2 py-2.5 text-[10px] font-bold transition hover:bg-emerald-700 sm:text-xs">
              <MessageSquare size={15} />
              SMS (28)
            </button>
            <button className="col-span-2 flex min-h-10 items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-50">
              <RefreshCw size={15} />
              Tezkor qaytarilish
            </button>
          </div>
        </section>

        {/* ASOSIY JADVAL VA QARZDORLAR */}
        <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-5">

          {/* SO'NGGI AMALLAR */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 xl:col-span-2">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  So'nggi qarz va to'lov amallari
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Do'kondagi so'nggi operatsiyalar
                </p>
              </div>
              <div className="flex min-w-0 gap-2">
                <div className="relative min-w-0 flex-1 sm:w-44 sm:flex-none">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Qidirish..."
                    className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-2 text-xs outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={filterAction}
                  onChange={(e) => setFilterAction(e.target.value)}
                  className="h-9 min-w-0 max-w-[125px] rounded-xl border border-slate-200 bg-slate-50 px-2 text-[10px] font-semibold outline-none focus:border-emerald-500 sm:max-w-none sm:text-xs"
                >
                  <option>Barcha amallar</option>
                  <option>Nasiya berildi</option>
                  <option>Qaytarildi</option>
                </select>
              </div>
            </div>

            <div className="mt-4 w-full overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    <th className="pb-3 pl-2">Mijoz</th>
                    <th className="pb-3">Mahsulot</th>
                    <th className="pb-3">Sana</th>
                    <th className="pb-3">Amaliyot</th>
                    <th className="pb-3">Summa</th>
                    <th className="pb-3 pr-2">Holati</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOperations.map((op) => (
                    <tr key={op.id} className="transition hover:bg-slate-50">
                      <td className="py-3 pl-2">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xs font-bold text-emerald-700">
                            {op.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{op.name}</p>
                            <p className="text-[10px] text-slate-400">{op.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-xs text-slate-600">{op.type}</td>
                      <td className="py-3 text-xs text-slate-500">{op.date}</td>
                      <td className="py-3 text-xs font-semibold text-slate-700">{op.action}</td>
                      <td className={`py-3 text-xs font-extrabold ${op.amount.startsWith("+") ? "text-emerald-600" : "text-rose-600"}`}>
                        {op.amount}
                      </td>
                      <td className="py-3 pr-2">
                        <span className={`whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-bold ${op.statusColor}`}>
                          {op.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredOperations.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-xs text-slate-400">
                        Amallar topilmadi
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <p className="text-[10px] text-slate-400 sm:text-xs">
                Jami 24 ta amaldan 5 tasi ko'rsatilmoqda
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50"
                >
                  <ChevronLeft size={15} />
                </button>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCurrentPage(n)}
                    className={`h-7 w-7 rounded-lg text-xs font-bold ${currentPage === n ? "bg-emerald-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
                  className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* TOP QARZDORLAR */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Eng katta qarzdorlar
              </h3>
              <AlertTriangle size={17} className="text-rose-500" />
            </div>

            <div className="space-y-2">
              {topDebtors.map((debtor) => (
                <div
                  key={debtor.rank}
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-transparent p-2 transition hover:border-slate-100 hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                      {debtor.rank}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-800">{debtor.name}</p>
                      <p className="truncate text-[10px] text-slate-400">{debtor.days}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-extrabold text-rose-600">{debtor.amount}</p>
                    <div className="mt-1 flex justify-end gap-1">
                      <a href={`sms:${debtor.phone}`} title="SMS" className="rounded-lg bg-emerald-50 p-1.5 text-emerald-600">
                        <MessageSquare size={13} />
                      </a>
                      <a href={`tel:${debtor.phone}`} title="Qo'ng'iroq" className="rounded-lg bg-blue-50 p-1.5 text-blue-600">
                        <PhoneCall size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-3 w-full border-t border-slate-100 pt-3 text-xs font-bold text-emerald-600 hover:text-emerald-700">
              Barcha qarzdorlarni ko'rish →
            </button>
          </div>
        </section>

        {/* SMS VA OVOZLI XABAR BALANSI */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                SMS va ovozli xabarnomalar
              </h3>
              <p className="mt-1 text-[11px] text-slate-400">
                Xabar yuborish limitlari
              </p>
            </div>
            <ShieldCheck className="text-emerald-600" size={21} />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex justify-between gap-2 text-xs font-semibold">
                <span className="text-slate-500">SMS limiti</span>
                <span className="text-slate-900">1,420 / 2,000</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[71%] rounded-full bg-emerald-500" />
              </div>
            </div>
            <div>
              <div className="mb-2 flex justify-between gap-2 text-xs font-semibold">
                <span className="text-slate-500">Ovozli robot</span>
                <span className="text-slate-900">89 / 120 daqiqa</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[74%] rounded-full bg-blue-500" />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-600 p-2 text-xs font-bold text-white">
                @QarzDaftarBot
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Faol integratsiya</p>
                <p className="text-[10px] text-slate-400">Telegram Bot orqali</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              <Check size={15} /> Ulangan
            </div>
          </div>

          <button className="mt-3 w-full rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 sm:w-auto sm:px-6">
            Hisobni to'ldirish (Payme / Click)
          </button>
        </section>

        {/* HAFTALIK GRAFIK VA DO'KON */}
        <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-5">

          {/* GRAFIK */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 xl:col-span-2">
            <div className="mb-4 flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  Haftalik qarz va to'lovlar
                </h3>
                <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                  Haftalik moliyaviy dinamika
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-[10px] font-semibold text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                  To'lov
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
                  Yangi qarz
                </span>
              </div>
            </div>

            <div className="flex h-40 items-end justify-between gap-2 px-1 pt-3 sm:h-52 sm:gap-4 sm:px-3">
              {weeklyChart.map((item) => (
                <div key={item.day} className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div
                      className="w-1/2 max-w-7 rounded-t-md bg-emerald-500 transition hover:bg-emerald-600"
                      style={{ height: `${item.tolov}%` }}
                      title={`To'lov: ${item.tolov}`}
                    />
                    <div
                      className="w-1/2 max-w-7 rounded-t-md bg-rose-400 transition hover:bg-rose-500"
                      style={{ height: `${item.qarz}%` }}
                      title={`Qarz: ${item.qarz}`}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 sm:text-xs">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500 sm:text-xs">
              <span>Haftalik undiruv: <b className="text-slate-800">17.5 mln</b></span>
              <span>Yangi nasiya: <b className="text-slate-800">12.7 mln</b></span>
            </div>
          </div>

          {/* DO'KON BALANSI */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Sarvar Oziq-Ovqat
                </h3>
                <Store size={18} className="text-emerald-600" />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-400">Naqd pul balansi</p>
                <h3 className="mt-2 break-words text-xl font-black text-slate-900 sm:text-2xl">
                  4,310,000
                </h3>
                <span className="text-xs text-slate-500">so'm</span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Do'koningizdagi naqd pul va plastik karta tushumlari hisoboti.
              </p>
            </div>

            <button className="mt-5 w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white transition hover:bg-slate-800">
              Kassani yopish / Hisobot
            </button>
          </div>
        </section>

        {/* OXIRGI MA'LUMOT */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[10px] text-slate-400 sm:text-xs">
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            Dashboard ma'lumotlari
          </span>
          <span>Qarz Daftar Pro</span>
        </div>

      </div>
    </div>
  );
}
