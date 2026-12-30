import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getContent } from "@/lib/store";
import AdminEditor from "./AdminEditor";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — Haseeb Zahid Portfolio", robots: { index: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await getContent();
  return (
    <div className="admin-shell">
      <div className="wrap">
        <span className="eyebrow">Admin Panel</span>
        <h1 style={{ fontSize: 36, marginBottom: 8 }}>Manage Your Website</h1>
        <p style={{ color: "var(--muted)", marginBottom: 30 }}>
          Everything on your website is editable here — hero, about, skills, pricing, contact, MockLab, Learning, header, footer, services, portfolio and blog. Edit below, then press Save.
          Changes appear on the live website immediately.
        </p>
        <AdminEditor initial={content} />
      </div>
    </div>
  );
}
