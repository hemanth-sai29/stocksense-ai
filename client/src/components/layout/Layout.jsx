import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-950 text-gray-100 flex overflow-hidden">
      <div className="ambient-glow"></div>
      
      <Navbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      
      <Sidebar isOpen={isSidebarOpen} setOpen={setIsSidebarOpen} />
      
      <main className="flex-1 w-full lg:ml-64 pt-16 relative z-10 overflow-auto scroll-smooth custom-scrollbar">
        {children}
      </main>
    </div>
  );
};

export default Layout;
