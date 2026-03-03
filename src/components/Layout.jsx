import { Link, Outlet } from 'react-router-dom';
import { Home, PlusSquare, Search, BarChart2, Heart, MessageCircle } from 'lucide-react';
import { useSocial } from '../context/SocialContext';

const Layout = () => {
  const { searchQuery, setSearchQuery, activePost } = useSocial();

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r fixed h-full p-6 flex flex-col bg-white z-50">
        <h1 className="text-2xl font-bold italic mb-10 hidden md:block">Instagram</h1>
        <nav className="space-y-6 flex-1">
          <Link to="/" className="flex items-center gap-4 hover:scale-105 transition-transform">
            <Home size={28} /> <span className="hidden md:block">Home</span>
          </Link>
          <Link to="/create" className="flex items-center gap-4 hover:scale-105 transition-transform">
            <PlusSquare size={28} /> <span className="hidden md:block">Create</span>
          </Link>
        </nav>

        {activePost && (
          <div className="mt-auto p-4 bg-gray-50 rounded-2xl border hidden md:block animate-in fade-in">
            <p className="text-[10px] font-black text-gray-400 uppercase mb-3 flex items-center gap-2">
              <BarChart2 size={14}/> Active Post Stats
            </p>
            <div className="flex justify-between">
              <div className="text-center"><p className="font-bold">{activePost.likes}</p><p className="text-[10px] text-gray-400">LIKES</p></div>
              <div className="text-center"><p className="font-bold">{activePost.comments.length}</p><p className="text-[10px] text-gray-400">COMMENTS</p></div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Area */}
      <div className="flex-1 ml-20 md:ml-64">
        <header className="h-16 border-b sticky top-0 bg-white/80 backdrop-blur-md z-40 flex items-center justify-center px-4">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 rounded-lg py-2 pl-10 pr-4 outline-none text-sm"
            />
          </div>
        </header>
        <main className="p-4"><Outlet /></main>
      </div>
    </div>
  );
};

export default Layout;