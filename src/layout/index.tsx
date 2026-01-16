import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authcontext";
import { Menu } from "../constanta/menu";
import { BellRing, Boxes, LogOut, Search, Settings, User} from "lucide-react";



const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();


  const location = useLocation();
  const isActivePath = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="flex h-screen bg-slate-900 text-white">
     
      <aside
        className={`
           w-60 bg-emerald-800 transition-all duration-300 flex flex-col`}
      >
      
        <div className="flex items-center justify-center h-16 ">
          <span className="text-xl font-bold flex gap-3"> <div className="text-amber-300
 "><Boxes /> </div>  My Warehouse</span>
        </div>

   
        <nav className="flex-1  py-4 space-y-2">
          {Menu.map((item) => {
            const active = isActivePath(item.path);
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`
                  flex items-center gap-3 w-full px-4 py-2 
                  transition-colors duration-200
                  ${active ? "bg-slate-200/50 border-l-4 border-slate-50 text-white" : "hover:bg-slate-700 text-slate-300"}
                `}
              >
                <span className="text-lg">{item.icon}</span>
                 <span className="font-medium">{item.title}</span>
              </button>
            );
          })}
        </nav>

    
        <div className="p-6 ">
          <button
            onClick={logout}
            className="w-full py-2 flex items-center gap-3 text-white justify-start"
          >
                      <span>
                          <LogOut/>
                      </span>
                      <span>
                          Sign Out
                      </span>
          </button>
        </div>
      </aside>

  
      <div className="flex-1 flex flex-col overflow-hidden">
      
        <header className="flex items-center justify-between h-18 px-6 bg-white shadow-md shadow-slate-700/30"
>
                  
                      <div className="bg-slate-100 w-xl flex justify-between p-2 rounded-lg shadow shadow-slate-500/30">
                      <input type="text" className="px-4 text-slate-600 outline-none focus:outline-none" placeholder="Search ..." /> 
                      <button className="text-slate-600">
                          <Search size={18}/>
                      </button>
                      </div>


                  <div className="flex gap-5">
                      <button className="text-slate-700">
                        <Settings/>  
                      </button>
                      <button className="text-slate-700">
                          <BellRing />
                      </button>
                             <button className="text-slate-700">
                          <User/>
                      </button>
                      </div>
       
        </header>

    
        <main className="flex-1 p-6 overflow-auto bg-slate-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
