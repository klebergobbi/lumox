import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Book, Home, Sparkles, LogOut, User } from 'lucide-react';
import { useAuthStore } from '../store/auth.store';
import authService from '../services/auth.service';
import { toast } from 'sonner';

export default function Layout() {
  const { user, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      clearAuth();
      navigate('/login');
      toast.success('Desconectado com sucesso');
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link to="/dashboard" className="flex items-center space-x-3">
                <img src="/logo.jpg" alt="Lumox" className="h-10 w-10 rounded-full object-cover" />
                <span className="text-xl font-bold">Lumox</span>
              </Link>
              <nav className="flex space-x-6">
                <Link to="/dashboard" className="flex items-center space-x-2 text-sm hover:text-primary transition-colors">
                  <Home className="h-4 w-4" />
                  <span>Painel</span>
                </Link>
                <Link to="/lessons" className="flex items-center space-x-2 text-sm hover:text-primary transition-colors">
                  <Book className="h-4 w-4" />
                  <span>Lições</span>
                </Link>
                <Link to="/lessons/generate" className="flex items-center space-x-2 text-sm hover:text-primary transition-colors">
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Lição</span>
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="text-sm">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
