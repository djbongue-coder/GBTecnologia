import { NavLink, useLocation } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuth';
import { cn } from '../utils/cn';
import {
  LayoutDashboard,
  Users,
  Building2,
  Key,
  Settings,
  HelpCircle,
} from 'lucide-react';

// Itens do menu
const menuItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Escolas', href: '/schools', icon: Building2, roles: ['Super Admin', 'Admin'] },
  { label: 'Usuários', href: '/users', icon: Users, roles: ['Super Admin', 'Admin'] },
  { label: 'Licenciamento', href: '/licensing', icon: Key, roles: ['Super Admin'] },
  { label: 'Configurações', href: '/settings', icon: Settings },
  { label: 'Ajuda', href: '/help', icon: HelpCircle },
];

// Componente de item do menu
const MenuItem: React.FC<{
  label: string;
  href: string;
  icon: React.ElementType;
  roles?: string[];
}> = ({ label, href, icon: Icon, roles }) => {
  const { user } = useAuthStore();
  const location = useLocation();

  // Verificar se o usuário tem permissão para ver este item
  if (roles && user && !roles.some((role) => user.roles.includes(role))) {
    return null;
  }

  const isActive = location.pathname === href;

  return (
    <NavLink
      to={href}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-blue-100 text-blue-700'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </NavLink>
  );
};

// Sidebar
export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0">
      <div className="p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">GB</span>
          </div>
          <span className="font-bold text-lg text-gray-900">Tecnologia</span>
        </div>

        {/* Menu */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <MenuItem key={item.href} {...item} />
          ))}
        </nav>
      </div>
    </aside>
  );
};
