// Order data — the signed-in customer, the seeded order history, and the
// store-wide admin order ledger. Ported verbatim from the prototype.

export interface AdminOrder {
  id: string;
  name: string;
  email: string;
  date: string;
  ts: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: number;
  total: number;
}

export const CUSTOMER = { name: "Aarav Sharma", email: "aarav.sharma@gmail.com" };

export const ADMIN_PER_PAGE = 7;

export const ADMIN_ORDERS: AdminOrder[] = [
  { id: "EDN-10461", name: "Diya Patel",     email: "diya.patel@outlook.com",   date: "22 Jun 2026", ts: 622, status: "Processing", items: 2, total: 9100 },
  { id: "EDN-10460", name: "Vivaan Reddy",   email: "vivaan.reddy@gmail.com",   date: "22 Jun 2026", ts: 621, status: "Shipped",    items: 1, total: 4700 },
  { id: "EDN-10459", name: "Ananya Iyer",    email: "ananya.iyer@yahoo.com",    date: "21 Jun 2026", ts: 611, status: "Delivered",  items: 3, total: 11600 },
  { id: "EDN-10458", name: "Kabir Nair",     email: "kabir.nair@gmail.com",     date: "21 Jun 2026", ts: 610, status: "Cancelled",  items: 1, total: 3200 },
  { id: "EDN-10457", name: "Saanvi Rao",     email: "saanvi@protonmail.com",    date: "20 Jun 2026", ts: 601, status: "Processing", items: 2, total: 7600 },
  { id: "EDN-10456", name: "Aditya Menon",   email: "aditya.menon@gmail.com",   date: "19 Jun 2026", ts: 591, status: "Delivered",  items: 1, total: 5500 },
  { id: "EDN-10455", name: "Ishaan Bose",    email: "ishaan.bose@hotmail.com",  date: "19 Jun 2026", ts: 590, status: "Shipped",    items: 2, total: 8300 },
  { id: "EDN-10454", name: "Myra Shah",      email: "myra.shah@gmail.com",      date: "18 Jun 2026", ts: 581, status: "Delivered",  items: 1, total: 4100 },
  { id: "EDN-10453", name: "Reyansh Gupta",  email: "reyansh.g@gmail.com",      date: "17 Jun 2026", ts: 571, status: "Processing", items: 3, total: 12400 },
  { id: "EDN-10452", name: "Anika Verma",    email: "anika.verma@gmail.com",    date: "16 Jun 2026", ts: 561, status: "Delivered",  items: 2, total: 6800 },
  { id: "EDN-10451", name: "Arjun Das",      email: "arjun.das@yahoo.com",      date: "15 Jun 2026", ts: 551, status: "Shipped",    items: 1, total: 3800 },
  { id: "EDN-10450", name: "Kiara Joshi",    email: "kiara.joshi@gmail.com",    date: "14 Jun 2026", ts: 541, status: "Delivered",  items: 2, total: 9900 },
  { id: "EDN-10449", name: "Vihaan Kapoor",  email: "vihaan.k@gmail.com",       date: "13 Jun 2026", ts: 531, status: "Cancelled",  items: 1, total: 2900 },
  { id: "EDN-10448", name: "Sara Khan",      email: "sara.khan@gmail.com",      date: "12 Jun 2026", ts: 521, status: "Delivered",  items: 1, total: 4700 },
  { id: "EDN-10447", name: "Dhruv Malhotra", email: "dhruv.m@gmail.com",        date: "11 Jun 2026", ts: 511, status: "Delivered",  items: 2, total: 7300 },
  { id: "EDN-10446", name: "Aarav Sharma",   email: "aarav.sharma@gmail.com",   date: "10 Jun 2026", ts: 501, status: "Delivered",  items: 1, total: 5500 },
];
