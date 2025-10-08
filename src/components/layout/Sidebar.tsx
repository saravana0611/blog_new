import React from 'react';
import { Home, Compass, TrendingUp, Bookmark, User, Settings, X } from 'lucide-react';

type Page = 'home' | 'explore' | 'trending' | 'post' | 'author';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentPage, onNavigate }) => {
  const menuItems = [
    { icon: Home, label: 'Home', page: 'home' as Page },
    { icon: Compass, label: 'Explore', page: 'explore' as Page },
    { icon: TrendingUp, label: 'Trending', page: 'trending' as Page },
    { icon: Bookmark, label: 'Bookmarks', page: 'home' as Page },
    { icon: User, label: 'Profile', page: 'author' as Page },
    { icon: Settings, label: 'Settings', page: 'home' as Page },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-64 glass border-r border-gray-200 dark:border-gray-800
          transform transition-transform duration-300 z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <h2 className="text-xl font-bold">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate(item.page)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${currentPage === item.page
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p className="font-medium mb-2">Popular Tags</p>
              <div className="flex flex-wrap gap-2">
                {['Tech', 'Design', 'Lifestyle', 'Travel'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
