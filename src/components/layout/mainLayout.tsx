import { Outlet } from "react-router-dom";
import Header from "./header";
import Sidebar from "./Sidebar";

const MainLayout = () => {
  return (
    <div className="flex w-full min-h-screen min-h-dvh overflow-hidden bg-[#f5f7fb]">
      <Sidebar />

      <div className="flex flex-1 flex-col gap-3.5 w-0 min-w-0 min-h-screen min-h-dvh p-3.5 overflow-hidden
                      max-[600px]:gap-2.5 max-[600px]:p-2
                      max-[380px]:gap-1.5 max-[380px]:p-1.5">
        <Header />

        <main className="flex-1 min-w-0 min-h-0 overflow-auto rounded-[14px] bg-white
                         max-[600px]:rounded-[11px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;