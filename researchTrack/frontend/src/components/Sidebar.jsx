import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiFolder, 
  FiCheckSquare, 
  FiFile, 
  FiUsers, 
  FiUser,
  FiX
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { user } = useAuth();

  const navItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard', roles: ['ADMIN', 'PI', 'MEMBER', 'VIEWER'] },
    { path: '/projects', icon: FiFolder, label: 'Projects', roles: ['ADMIN', 'PI', 'MEMBER', 'VIEWER'] },
    { path: '/milestones', icon: FiCheckSquare, label: 'Milestones', roles: ['ADMIN', 'PI', 'MEMBER', 'VIEWER'] },
    { path: '/documents', icon: FiFile, label: 'Documents', roles: ['ADMIN', 'PI', 'MEMBER', 'VIEWER'] },
    { path: '/users', icon: FiUsers, label: 'Users', roles: ['ADMIN'] },
    { path: '/profile', icon: FiUser, label: 'Profile', roles: ['ADMIN', 'PI', 'MEMBER', 'VIEWER'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform
          bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Close button for mobile */}
        <button
          onClick={closeSidebar}
          className="absolute top-4 right-4 lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <FiX className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>

        <div className="h-full px-3 pb-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            {filteredNavItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center p-3 rounded-lg transition-colors group ${
                      isActive
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="ml-3">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
