import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Key, Search, Plus, Pencil, Trash2, Eye, Calendar, Users, Building2 } from 'lucide-react';
import api from '../services/api';
import { School, LicenseType } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

// Página de Licenciamento
export const LicensingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Buscar escolas (para exibir licenças)
  const { data: schools, isLoading, error } = useQuery<School[]>({
    queryKey: ['schools'],
    queryFn: async () => {
      const response = await api.get('/schools');
      return response.data;
    },
  });

  // Filtrar escolas com licença
  const filteredSchools = schools?.filter(
    (school) =>
      school.licenseKey &&
      (school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.licenseKey.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        Erro ao carregar licenças: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Licenciamento</h1>
          <p className="text-gray-500 mt-1">
            Gerencie as licenças das escolas.
          </p>
        </div>
        <Button size="md" leftIcon={<Plus className="h-4 w-4" />}>
          Gerar Nova Licença
        </Button>
      </div>

      {/* Busca */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          placeholder="Buscar licenças..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabela de licenças */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Escola
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Chave de Licença
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Tipo
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Usuários Máx.
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Validade
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredSchools?.length ? (
              filteredSchools.map((school) => (
                <tr key={school.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-purple-600" />
                      </div>
                      <span className="font-medium text-gray-900">{school.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded">
                      {school.licenseKey}
                    </code>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${
                        school.licenseType === 'Enterprise'
                          ? 'bg-purple-100 text-purple-700'
                          : school.licenseType === 'Pro'
                          ? 'bg-blue-100 text-blue-700'
                          : school.licenseType === 'Basic'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {school.licenseType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-600">
                      {school.maxUsers || 'Ilimitado'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-600">
                      {school.expiresAt
                        ? new Date(school.expiresAt).toLocaleDateString('pt-BR')
                        : 'Sem data'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${
                        school.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {school.isActive ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => console.log('Visualizar', school.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => console.log('Editar', school.id)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => console.log('Deletar', school.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  Nenhuma licença encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Rodapé da tabela */}
      {filteredSchools?.length && (
        <div className="flex items-center justify-between text-sm text-gray-500">
          <p>Exibindo {filteredSchools.length} licenças</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Anterior
            </Button>
            <Button variant="outline" size="sm" disabled>
              Próximo
            </Button>
          </div>
        </div>
      )}

      {/* Modal para gerar nova licença (exemplo) */}
      <div className="hidden">
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Gerar Nova Licença
            </h2>
            <form className="space-y-4">
              <Input label="Escola" placeholder="Selecione uma escola" />
              <Input label="Tipo de Licença" placeholder="Selecione o tipo" />
              <Input label="Usuários Máximos" type="number" placeholder="0" />
              <Input label="Data de Expiração" type="date" />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => {}}>
                  Cancelar
                </Button>
                <Button type="submit">Gerar Licença</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
