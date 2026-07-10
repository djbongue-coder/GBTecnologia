import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User, AuthState, LoginCredentials, RegisterCredentials, AuthTokens } from '../types';
import api, { handleApiError } from '../services/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// Estado inicial
const initialState: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: true,
};

// Criar a store de autenticação
export const useAuthStore = create<AuthState & {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setTokens: (tokens: AuthTokens | null) => void;
  refreshTokens: () => Promise<void>;
  fetchMe: () => Promise<void>;
}>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // Login
        login: async (credentials: LoginCredentials) => {
          try {
            set({ isLoading: true });
            const response = await api.post('/auth/login', credentials);
            const { accessToken, refreshToken, user } = response.data;

            // Salvar tokens e usuário
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('user', JSON.stringify(user));

            set({
              user,
              tokens: { accessToken, refreshToken },
              isAuthenticated: true,
              isLoading: false,
            });

            toast.success('Login realizado com sucesso!');
          } catch (error) {
            set({ isLoading: false });
            const message = handleApiError(error);
            toast.error(message);
            throw error;
          }
        },

        // Register
        register: async (credentials: RegisterCredentials) => {
          try {
            set({ isLoading: true });
            const response = await api.post('/auth/register', credentials);
            const { accessToken, refreshToken, user } = response.data;

            // Salvar tokens e usuário
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('user', JSON.stringify(user));

            set({
              user,
              tokens: { accessToken, refreshToken },
              isAuthenticated: true,
              isLoading: false,
            });

            toast.success('Cadastro realizado com sucesso!');
          } catch (error) {
            set({ isLoading: false });
            const message = handleApiError(error);
            toast.error(message);
            throw error;
          }
        },

        // Logout
        logout: () => {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          set({
            user: null,
            tokens: null,
            isAuthenticated: false,
            isLoading: false,
          });
          toast.success('Logout realizado com sucesso!');
        },

        // Set user
        setUser: (user: User | null) => {
          set({ user });
          if (user) {
            localStorage.setItem('user', JSON.stringify(user));
          } else {
            localStorage.removeItem('user');
          }
        },

        // Set tokens
        setTokens: (tokens: AuthTokens | null) => {
          set({ tokens });
          if (tokens) {
            localStorage.setItem('accessToken', tokens.accessToken);
            localStorage.setItem('refreshToken', tokens.refreshToken);
          } else {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
          }
        },

        // Refresh tokens
        refreshTokens: async () => {
          try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
              throw new Error('Refresh token não encontrado.');
            }

            const response = await api.post('/auth/refresh', { refreshToken });
            const { accessToken, refreshToken: newRefreshToken } = response.data;

            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', newRefreshToken);

            set({ tokens: { accessToken, refreshToken: newRefreshToken } });
          } catch (error) {
            get().logout();
            throw error;
          }
        },

        // Fetch user data (me)
        fetchMe: async () => {
          try {
            set({ isLoading: true });
            const response = await api.get('/auth/me');
            const user = response.data.user;

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
            });
          } catch (error) {
            set({ isLoading: false });
            get().logout();
          }
        },
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          tokens: state.tokens,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    { name: 'AuthStore' }
  )
);

// Hook personalizado para autenticação
export const useAuth = () => {
  const store = useAuthStore();
  const navigate = useNavigate();

  // Função para redirecionar após login
  const loginAndRedirect = async (credentials: LoginCredentials, redirectTo: string = '/') => {
    await store.login(credentials);
    navigate(redirectTo);
  };

  // Função para redirecionar após register
  const registerAndRedirect = async (credentials: RegisterCredentials, redirectTo: string = '/') => {
    await store.register(credentials);
    navigate(redirectTo);
  };

  return {
    ...store,
    loginAndRedirect,
    registerAndRedirect,
  };
};

// Provider para o React Router
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading, fetchMe } = useAuthStore();

  // Verificar autenticação ao montar o componente
  React.useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token && !isAuthenticated && !isLoading) {
      fetchMe();
    } else if (!token && isAuthenticated) {
      useAuthStore.getState().logout();
    }
  }, [isAuthenticated, isLoading, fetchMe]);

  return <>{children}</>;
};
