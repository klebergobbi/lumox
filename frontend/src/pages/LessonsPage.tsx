import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import lessonsService from '../services/lessons.service';
import { getLevelLabel, getTypeLabel } from '../lib/utils';

export default function LessonsPage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    level: '',
    type: '',
  });

  const { data: lessons, isLoading } = useQuery({
    queryKey: ['lessons', search, filters],
    queryFn: () =>
      lessonsService.getAll({
        search,
        level: filters.level || undefined,
        type: filters.type || undefined,
      }),
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Lições</h1>
          <p className="text-muted-foreground mt-2">Navegue e inicie suas lições de idiomas</p>
        </div>
        <Link to="/lessons/generate">
          <Button>
            <Sparkles className="mr-2 h-4 w-4" />
            Gerar com IA
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar lições..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <select
              value={filters.level}
              onChange={(e) => setFilters({ ...filters, level: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Todos os Níveis</option>
              <option value="A1_BEGINNER">A1 - Iniciante</option>
              <option value="A2_ELEMENTARY">A2 - Elementar</option>
              <option value="B1_INTERMEDIATE">B1 - Intermediário</option>
              <option value="B2_UPPER_INTERMEDIATE">B2 - Intermediário Avançado</option>
              <option value="C1_ADVANCED">C1 - Avançado</option>
              <option value="C2_PROFICIENT">C2 - Proficiente</option>
            </select>

            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Todos os Tipos</option>
              <option value="VOCABULARY">Vocabulário</option>
              <option value="GRAMMAR">Gramática</option>
              <option value="CONVERSATION">Conversação</option>
              <option value="READING">Leitura</option>
              <option value="WRITING">Escrita</option>
              <option value="LISTENING">Audição</option>
              <option value="MIXED">Misto</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Lessons Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Carregando lições...</p>
        </div>
      ) : lessons && lessons.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson: any) => (
            <Card key={lesson.id} className="hover:shadow-lg transition-shadow">
              <Link to={`/lessons/${lesson.id}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {getTypeLabel(lesson.type)}
                    </span>
                    {lesson.isAiGenerated && (
                      <span className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full flex items-center">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-lg">{lesson.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{lesson.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Nível:</span>
                      <span className="font-medium">{getLevelLabel(lesson.level)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Duração:</span>
                      <span className="font-medium">{lesson.estimatedDuration} min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Exercícios:</span>
                      <span className="font-medium">{lesson._count?.exercises || 0}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Iniciar Lição
                  </Button>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">Nenhuma lição encontrada</p>
          <Link to="/lessons/generate">
            <Button>
              <Sparkles className="mr-2 h-4 w-4" />
              Gerar Lição com IA
            </Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
