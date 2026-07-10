import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { AlertTriangle } from 'lucide-react';

// Página 404
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
          <AlertTriangle className="h-10 w-10 text-red-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-xl text-gray-600 mb-4">Página não encontrada</p>
        <p className="text-gray-500 mb-8">
          Desculpe, a página que você está procurando não existe.
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={() => history.back()}>
            Voltar
          </Button>
          <Button asChild>
            <Link to="/">Ir para o Início</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
