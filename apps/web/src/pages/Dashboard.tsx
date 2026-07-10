import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../hooks/useAuth';
import api from '../services/api';
import { Building2, Users, Key, BarChart3, Activity, CreditCard, Settings } from 'lucide-react';

// Cartões de estatísticas
const stats = [
  { label: 'Escolas', value: '24', icon: Building2, color: 'blue' },
  { label: 'Usuários', value: '1.2K', icon: Users, color: 'green' },
  { label: 'Licenças Ativas', value: '18', icon: Key, color: 'purple' },
  { label: 'Faturamento', value: 'R$ 45.8K', icon: CreditCard, color: 'orange' },
];

// Componente de cartão de estatística
const StatCard: React.FC<{
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
}> = ({ label, value, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};

// Página de Dashboard
export const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();

  // Buscar dados do usuário (exemplo)
  const { data: meData } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const response = await api.get('/auth/me');
      return response.data;
    },
  });

  return (
    <div className="space-y-8">
      {/* Bem-vindo */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bem-vindo de volta, {user?.name}!</h1>
        <p className="text-gray-500 mt-1">
          Aqui está o que está acontecendo com sua escola hoje.
        </p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Gráficos e atividades recentes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de atividades */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Atividades Recentes</h2>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Novo usuário cadastrado</p>
                  <p className="text-sm text-gray-500">Há 2 horas</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico de barras */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Estatísticas</h2>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64 flex items-end justify-between space-x-2">
            {[40, 60, 80, 100, 70, 90, 50].map((value, index) => (
              <div key={index} className="flex-1 bg-gray-200 rounded-t-lg relative">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${value}%` }}
                />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">
                  {value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Nova Escola', href: '/schools/new', icon: Building2 },
            { label: 'Novo Usuário', href: '/users/new', icon: Users },
            { label: 'Gerar Licença', href: '/licensing/new', icon: Key },
            { label: 'Configurações', href: '/settings', icon: Settings },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <action.icon className="h-6 w-6 text-gray-600" />
              <span className="font-medium text-gray-900">{action.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
