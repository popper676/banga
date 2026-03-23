import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="flex-1 p-4 lg:p-8 overflow-auto lg:ml-0 ml-0 pt-20 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
