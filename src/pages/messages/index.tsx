
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  MessageSquare,
  Phone,
  Send,
  Search,
  Clock,
  CheckCircle2,
  X,
  Mic,
  ChevronDown,
  CalendarClock,
  AlertCircle,
  Wallet,
  RefreshCw,
} from "lucide-react";

// ================= TYPES =================

type Customer = {
  id: number;
  name: string;
  phone: string;
  debt: number;
  lastPayment: string;
  status: "Qarzdor" | "To'langan";
  lastMessageAt?: string;
  lastMessageType?: "SMS" | "Ovozli";
};

type MessageType = "SMS" | "Ovozli";

type HistoryItem = {
  id: number;
  date: string;
  type: MessageType;
  message: string;
  count: number;
  customerNames: string[];
  status: string;
};

// ================= DATA =================

const initialCustomers: Customer[] = [
  {
    id: 1,
    name: "Aliyev Sardor",
    phone: "+998 90 123 45 67",
    debt: 2500000,
    lastPayment: "—",
    status: "Qarzdor",
  },
  {
    id: 2,
    name: "Karimova Dilshoda",
    phone: "+998 91 987 65 43",
    debt: 1200000,
    lastPayment: "—",
    status: "Qarzdor",
  },
  {
    id: 3,
    name: "Toshmatov Aziz",
    phone: "+998 93 555 11 22",
    debt: 800000,
    lastPayment: "—",
    status: "Qarzdor",
  },
  {
    id: 4,
    name: "Jabborov Umid",
    phone: "+998 94 111 22 33",
    debt: 1500000,
    lastPayment: "12.11.2025",
    status: "To'langan",
  },
  {
    id: 5,
    name: "Raximova Madina",
    phone: "+998 95 666 77 88",
    debt: 950000,
    lastPayment: "10.11.2025",
    status: "To'langan",
  },
];

const initialHistory: HistoryItem[] = [
  {
    id: 1,
    date: "18.11.2025 16:45:00",
    type: "SMS",
    message: "Hurmatli mijoz! Sizning qarzingiz mavjud...",
    count: 3,
    customerNames: ["Aliyev Sardor", "Karimova Dilshoda", "Toshmatov Aziz"],
    status: "Demo",
  },
  {
    id: 2,
    date: "17.11.2025 14:20:00",
    type: "Ovozli",
    message: "To'lov muddati yaqinlashmoqda...",
    count: 5,
    customerNames: [],
    status: "Demo",
  },
  {
    id: 3,
    date: "15.11.2025 11:30:00",
    type: "SMS",
    message: "Rahmat! To'lov uchun minnatdormiz!",
    count: 2,
    customerNames: [],
    status: "Demo",
  },
];

const STORAGE_KEYS = {
  customers: "qarz_sms_customers",
  history: "qarz_sms_history",
  selected: "qarz_sms_selected",
};

// ================= HELPERS =================

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getCurrentDateTime() {
  return new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function formatMoney(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
}

function formatDate(date: string) {
  return date || "Hali yuborilmagan";
}

// ================= COMPONENT =================

export default function Message() {
  const [customers, setCustomers] = useState<Customer[]>(() =>
    readStorage(STORAGE_KEYS.customers, initialCustomers)
  );

  const [history, setHistory] = useState<HistoryItem[]>(() =>
    readStorage(STORAGE_KEYS.history, initialHistory)
  );

  const [selected, setSelected] = useState<number[]>(() =>
    readStorage(STORAGE_KEYS.selected, [])
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Barchasi");

  const [message, setMessage] = useState(
    "Hurmatli mijoz! Sizning qarzingiz mavjud. Iltimos, yaqin kunlarda to'lovni amalga oshiring. Rahmat!"
  );

  const [voiceMessage, setVoiceMessage] = useState(
    "Assalomu alaykum! Sizda qarzdorlik mavjud. Iltimos, to'lovni amalga oshirishingizni so'raymiz. Rahmat!"
  );

  const [modalType, setModalType] = useState<MessageType | null>(null);
  const [toast, setToast] = useState("");
  const [showAllHistory, setShowAllHistory] = useState(false);

  // ================= SAVE DATA =================

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selected, JSON.stringify(selected));
  }, [selected]);

  // ================= COUNTS =================

  const debtorCount = customers.filter(
    (customer) => customer.status === "Qarzdor"
  ).length;

  const selectedCount = selected.length;

  const totalDebt = customers
    .filter((customer) => customer.status === "Qarzdor")
    .reduce((sum, customer) => sum + customer.debt, 0);

  // ================= SEARCH AND FILTER =================

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(searchValue) ||
        customer.phone.includes(searchValue);

      const matchesFilter =
        filter === "Barchasi" ||
        (filter === "Qarzdorlar" && customer.status === "Qarzdor") ||
        (filter === "To'langanlar" && customer.status === "To'langan");

      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filter]);

  const allSelected =
    filteredCustomers.filter((c) => c.status === "Qarzdor").length > 0 &&
    filteredCustomers
      .filter((c) => c.status === "Qarzdor")
      .every((c) => selected.includes(c.id));

  // ================= SELECTION =================

  const toggleCustomer = (id: number) => {
    const customer = customers.find((c) => c.id === id);

    if (!customer || customer.status !== "Qarzdor") return;

    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const toggleAll = () => {
    const visibleDebtors = filteredCustomers
      .filter((c) => c.status === "Qarzdor")
      .map((c) => c.id);

    if (allSelected) {
      setSelected((prev) =>
        prev.filter((id) => !visibleDebtors.includes(id))
      );
    } else {
      setSelected((prev) =>
        Array.from(new Set([...prev, ...visibleDebtors]))
      );
    }
  };

  // ================= OPEN SEND MODAL =================

  const openSendModal = (type: MessageType) => {
    if (selected.length === 0) {
      setToast("Avval qarzdorlarni belgilang!");
      return;
    }

    if (type === "SMS" && !message.trim()) {
      setToast("SMS matnini kiriting!");
      return;
    }

    if (type === "Ovozli" && !voiceMessage.trim()) {
      setToast("Ovozli xabar matnini kiriting!");
      return;
    }

    setModalType(type);
  };

  // ================= CREATE SEND REQUEST =================

  const confirmSend = () => {
    if (!modalType || selected.length === 0) return;

    const selectedCustomers = customers.filter(
      (customer) => selected.includes(customer.id)
    );

    const currentTime = getCurrentDateTime();

    const newHistory: HistoryItem = {
      id: Date.now(),
      date: currentTime,
      type: modalType,
      message: modalType === "SMS" ? message : voiceMessage,
      count: selectedCustomers.length,
      customerNames: selectedCustomers.map((c) => c.name),
      status: "API ulanmagan",
    };

    // Har bir mijozning oxirgi xabar vaqtini saqlash
    setCustomers((prev) =>
      prev.map((customer) =>
        selected.includes(customer.id)
          ? {
              ...customer,
              lastMessageAt: currentTime,
              lastMessageType: modalType,
            }
          : customer
      )
    );

    setHistory((prev) => [newHistory, ...prev]);

    setModalType(null);

    setToast(
      `${selectedCustomers.length} ta mijoz uchun ${modalType} so'rovi tarixga saqlandi. API ulanmagan.`
    );
  };

  // ================= RESET DEMO DATA =================

  const resetDemo = () => {
    setCustomers(initialCustomers);
    setHistory(initialHistory);
    setSelected([]);
    setToast("Demo ma'lumotlari tiklandi.");
  };

  // ================= UI =================

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-3 text-slate-800 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-5">

        {/* HEADER */}

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            SMS va ovozli xabarlar
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Qarzdorlarga SMS yuborish
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Tanlangan mijozlarga SMS yoki ovozli xabar yuboring
                va ularning holatini kuzating.
              </p>
            </div>

            <button
              onClick={resetDemo}
              className="flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Demo ma'lumotlarni tiklash
            </button>
          </div>
        </div>

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
              <Users size={25} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">
                Qarzdorlar soni
              </p>
              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {debtorCount} ta
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Wallet size={25} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">
                Jami qarzdorlik
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {formatMoney(totalDebt)}
              </h2>
            </div>
          </div>

          <button
            onClick={() => openSendModal("SMS")}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">SMS yuborish</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedCount} ta mijoz tanlangan
                </p>
              </div>
            </div>
            <Send size={20} className="text-emerald-600" />
          </button>

          <button
            onClick={() => openSendModal("Ovozli")}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-violet-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Ovozli SMS</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedCount} ta mijoz tanlangan
                </p>
              </div>
            </div>
            <Mic size={20} className="text-violet-600" />
          </button>
        </div>

        {/* MESSAGE COMPOSER */}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <MessageSquare size={19} className="text-emerald-600" />
                SMS matni
              </h3>
              <span
                className={`text-xs font-medium ${
                  message.length >= 150 ? "text-orange-500" : "text-slate-400"
                }`}
              >
                {message.length}/160
              </span>
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={160}
              rows={4}
              placeholder="SMS xabar matnini yozing..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-50"
            />

            <button
              onClick={() => openSendModal("SMS")}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              <Send size={18} />
              Tanlanganlarga SMS yuborish
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Mic size={19} className="text-violet-600" />
                Ovozli xabar matni
              </h3>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                Ovozli
              </span>
            </div>

            <textarea
              value={voiceMessage}
              onChange={(e) => setVoiceMessage(e.target.value)}
              rows={4}
              placeholder="Ovozli xabar matnini yozing..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
            />

            <button
              onClick={() => openSendModal("Ovozli")}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              <Phone size={18} />
              Tanlanganlarga ovozli xabar
            </button>
          </div>
        </div>

        {/* CUSTOMER TABLE */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex cursor-pointer items-center gap-3 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  className="h-5 w-5 cursor-pointer accent-emerald-600"
                />
                Barchasini tanlash
              </label>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                {selectedCount} ta tanlangan
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Mijoz qidirish..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-400 sm:w-60"
                />
              </div>

              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-sm outline-none focus:border-emerald-400 sm:w-40"
                >
                  <option>Barchasi</option>
                  <option>Qarzdorlar</option>
                  <option>To'langanlar</option>
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="w-14 px-5 py-4">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      className="h-4 w-4 accent-emerald-600"
                    />
                  </th>
                  <th className="px-4 py-4">№</th>
                  <th className="px-4 py-4">Mijoz ismi</th>
                  <th className="px-4 py-4">Telefon raqami</th>
                  <th className="px-4 py-4">Qarz summasi</th>
                  <th className="px-4 py-4">Oxirgi to'lov</th>
                  <th className="px-4 py-4">Holati</th>
                  <th className="px-4 py-4">Oxirgi xabar</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((customer, index) => {
                  const isSelected = selected.includes(customer.id);
                  const isDebtor = customer.status === "Qarzdor";

                  return (
                    <tr
                      key={customer.id}
                      onClick={() => toggleCustomer(customer.id)}
                      className={`transition ${
                        isDebtor ? "cursor-pointer hover:bg-emerald-50/50" : "bg-slate-50/40"
                      } ${isSelected ? "bg-emerald-50/40" : ""}`}
                    >
                      <td className="px-5 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={!isDebtor}
                          onChange={() => toggleCustomer(customer.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="h-5 w-5 cursor-pointer accent-emerald-600 disabled:cursor-not-allowed disabled:opacity-30"
                        />
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-400">
                        {index + 1}
                      </td>

                      <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                        {customer.name}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-600">
                        {customer.phone}
                      </td>

                      <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                        {formatMoney(customer.debt)}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-500">
                        {customer.lastPayment}
                      </td>

                      <td className="px-4 py-4">
                        {isDebtor ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Qarzdor
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                            <span className="h-2 w-2 rounded-full bg-blue-500" />
                            To'langan
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        {customer.lastMessageAt ? (
                          <div className="space-y-1">
                            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 size={14} />
                              {customer.lastMessageType}
                            </span>
                            <span className="block whitespace-nowrap text-xs text-slate-500">
                              {formatDate(customer.lastMessageAt)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Hali yuborilmagan
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-sm text-slate-400">
                      Mijoz topilmadi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:justify-between">
            <span>Jami {filteredCustomers.length} ta mijoz</span>
            <span>{selectedCount} ta mijoz tanlangan</span>
          </div>
        </div>

        {/* HISTORY */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Clock size={20} className="text-slate-500" />
              Yuborilgan SMSlar va ovozli xabarlar tarixi
            </h3>

            <button
              onClick={() => setShowAllHistory(!showAllHistory)}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              {showAllHistory ? "Kamroq ko'rish" : "Barchasini ko'rish"} →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-4">Sana va vaqt</th>
                  <th className="px-5 py-4">Xabar turi</th>
                  <th className="px-5 py-4">Xabar matni</th>
                  <th className="px-5 py-4">Qancha mijozga</th>
                  <th className="px-5 py-4">Holati</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {(showAllHistory ? history : history.slice(0, 5)).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <CalendarClock size={15} className="text-slate-400" />
                        {item.date}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          item.type === "SMS"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-violet-50 text-violet-700"
                        }`}
                      >
                        {item.type === "SMS" ? (
                          <Send size={13} />
                        ) : (
                          <Phone size={13} />
                        )}
                        {item.type}
                      </span>
                    </td>

                    <td className="max-w-[350px] px-5 py-4">
                      <p className="truncate text-sm text-slate-600">
                        {item.message}
                      </p>
                      {item.customerNames.length > 0 && (
                        <p className="mt-1 text-xs text-slate-400">
                          {item.customerNames.join(", ")}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                      {item.count} ta
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                        <AlertCircle size={14} />
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {history.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-sm text-slate-400">
                      Hozircha xabarlar tarixi mavjud emas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* API NOTE */}

        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-amber-800">
              Demo rejim
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-700">
              Hozircha xabarlar tarixi, vaqt va mijozlar brauzerda saqlanadi.
              Haqiqiy SMS yoki ovozli qo'ng'iroq yuborilmaydi. Buning uchun
              backend, SMS operator API va ovozli qo'ng'iroq xizmati ulanishi kerak.
              Haqiqiy yetkazilganlik holati faqat operator javobi orqali belgilanadi.
            </p>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}

      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-xl p-3 ${
                    modalType === "SMS"
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-violet-100 text-violet-600"
                  }`}
                >
                  {modalType === "SMS" ? (
                    <MessageSquare size={23} />
                  ) : (
                    <Mic size={23} />
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {modalType === "SMS"
                      ? "SMS yuborishni tasdiqlash"
                      : "Ovozli xabarni tasdiqlash"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedCount} ta qarzdor tanlangan
                  </p>
                </div>
              </div>

              <button
                onClick={() => setModalType(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
                Xabar matni
              </p>
              <p className="text-sm leading-6 text-slate-700">
                {modalType === "SMS" ? message : voiceMessage}
              </p>
            </div>

            <div className="mb-5 flex items-center justify-between text-sm">
              <span className="text-slate-500">Tanlangan mijozlar</span>
              <span className="font-bold text-slate-900">
                {selectedCount} ta
              </span>
            </div>

            <div className="mb-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-700">
              Demo rejimda haqiqiy xabar yuborilmaydi. Faqat so'rov va vaqt
              tarixga saqlanadi.
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setModalType(null)}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Bekor qilish
              </button>

              <button
                onClick={confirmSend}
                className={`flex-1 rounded-xl py-3 text-sm font-semibold text-white transition ${
                  modalType === "SMS"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-violet-600 hover:bg-violet-700"
                }`}
              >
                Tasdiqlash
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
          <CheckCircle2
            className="mt-0.5 shrink-0 text-emerald-500"
            size={21}
          />
          <p className="text-sm font-medium leading-5 text-slate-700">
            {toast}
          </p>
          <button
            onClick={() => setToast("")}
            className="ml-auto text-slate-400 hover:text-slate-700"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
}