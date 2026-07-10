import { Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuth';
import { Button } from './Button';
import { Sidebar } from './Sidebar';

// Layout principal da aplicação
export const Layout: React.FC = () => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Conteúdo principal */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-gray-900">GB Tecnologia</h1>
                </div>
                <div className="flex items-center space-x-4">
                  <Button variant="outline" onClick={handleLogout}>
                    Sair
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Conteúdo */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>

          {/* Footer */}
          <footer className="bg-white border-t py-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
              <p>© {new Date().getFullYear()} GB Tecnologia. Todos os direitos reservados.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
