import type { ReactNode } from "react";
import Sidebar from "../sidebar/Sidebar";

function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[18rem_1fr] min-h-screen">
      <Sidebar />
      <main className="flex min-h-screen min-w-0 flex-col">{children}</main>
    </div>
  );
}

export default AppLayout;
