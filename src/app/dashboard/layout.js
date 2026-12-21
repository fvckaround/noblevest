import Shell from "@/components/dashboard/Shell";

export const metadata = { title: "Dashboard - NobleVest" };

export default function DashboardLayout({ children }) {
  return <Shell>{children}</Shell>;
}
