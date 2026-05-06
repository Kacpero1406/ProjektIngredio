import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Refrigerator, ChefHat, Heart, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Lodówka', path: '/fridge', icon: Refrigerator },
    { name: 'Przepisy', path: '/recipes', icon: ChefHat },
    { name: 'Ulubione', path: '/favorites', icon: Heart },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      {/* Top Header - Desktop only */}
      <header className="hidden md:flex bg-white shadow-sm p-4 justify-between items-center px-8">
        <h1 className="text-2xl font-bold text-green-600">Ingredio</h1>
        
        <div className="flex items-center space-x-6">
          <nav className="flex space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 p-2 rounded-md transition-colors ${
                    isActive ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {user && (
            <div className="flex items-center border-l border-gray-200 pl-6 space-x-4">
              <div className="flex items-center space-x-2 text-gray-700">
                <div className="bg-green-100 p-1.5 rounded-full text-green-700">
                  <UserIcon size={18} />
                </div>
                <span className="text-sm font-medium max-w-[150px] truncate">{user.email}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
                title="Wyloguj się"
              >
                <LogOut size={18} />
                <span className="text-sm font-medium">Wyloguj</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 md:pb-8">
        <Outlet />
      </main>

      {/* Bottom Nav - Mobile only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="flex justify-around items-center p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors flex-1 ${
                  isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'
                }`}
              >
                <Icon size={24} className={isActive ? 'fill-green-100' : ''} />
                <span className="text-[10px] mt-1 font-medium">{item.name}</span>
              </Link>
            );
          })}
          
          {user && (
            <button
              onClick={logout}
              className="flex flex-col items-center p-2 rounded-lg text-gray-500 hover:text-red-500 transition-colors flex-1"
            >
              <LogOut size={24} />
              <span className="text-[10px] mt-1 font-medium">Wyloguj</span>
            </button>
          )}
        </div>
        
        {/* User Info Mobile Overlay (optional, but requested email) */}
        {user && (
          <div className="bg-gray-50 px-4 py-1 border-t border-gray-100 flex justify-center items-center">
            <span className="text-[10px] text-gray-400 font-medium truncate">Zalogowany jako: {user.email}</span>
          </div>
        )}
      </nav>
    </div>
  );
}
