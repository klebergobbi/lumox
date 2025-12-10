import { useQuery } from '@tanstack/react-query';
import { Book, Target, Flame, Trophy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAuthStore } from '../store/auth.store';
import authService from '../services/auth.service';
import lessonsService from '../services/lessons.service';
import { Link } from 'react-router-dom';
import { getLevelLabel } from '../lib/utils';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const { data: stats } = useQuery({
    queryKey: ['user-stats'],
    queryFn: () => authService.getStats(),
  });

  const { data: lessons } = useQuery({
    queryKey: ['recent-lessons'],
    queryFn: () => lessonsService.getAll({ language: user?.targetLanguage }),
  });

  const recentLessons = lessons?.slice(0, 4) || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Bem-vindo de volta, {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">
          Continue sua jornada de aprendizado de {user?.targetLanguage} no nível {getLevelLabel(user?.currentLevel || '')} 
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pontos Totais</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalPoints || 0}</div>
            <p className="text-xs text-muted-foreground">Continue aprendendo para ganhar mais!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sequência Atual</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.currentStreak || 0} dias</div>
            <p className="text-xs text-muted-foreground">Maior: {stats?.longestStreak || 0} dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lições Completas</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.lessonsCompleted || 0}</div>
            <p className="text-xs text-muted-foreground">{stats?.exercisesCompleted || 0} exercícios feitos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.accuracyRate?.toFixed(0) || 0}%</div>
            <p className="text-xs text-muted-foreground">
              {stats?.correctAttempts || 0}/{stats?.totalAttempts || 0} corretos
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Lições Recentes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Lições Recentes</h2>
          <Link to="/lessons">
            <Button variant="outline">Ver Todas</Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recentLessons.map((lesson: any) => (
            <Card key={lesson.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <Link to={`/lessons/${lesson.id}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {lesson.type}
                    </span>
                    <span className="text-xs text-muted-foreground">{lesson.estimatedDuration}min</span>
                  </div>
                  <CardTitle className="text-lg">{lesson.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{lesson.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{getLevelLabel(lesson.level)}</span>
                    <span>{lesson._count?.exercises || 0} exercícios</span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        {recentLessons.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">Nenhuma lição disponível ainda</p>
            <Link to="/lessons/generate">
              <Button>Gerar Sua Primeira Lição</Button>
            </Link>
          </Card>
        )}
      </div>

      {/* Ações Rápidas */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Link to="/lessons/generate">
            <Button>Gerar Lição com IA</Button>
          </Link>
          <Link to="/lessons">
            <Button variant="outline">Explorar Lições</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
