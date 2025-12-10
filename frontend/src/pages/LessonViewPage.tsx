import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import lessonsService from '../services/lessons.service';
import { getLevelLabel, getTypeLabel } from '../lib/utils';
import { Book, Clock, Target } from 'lucide-react';

export default function LessonViewPage() {
  const { id } = useParams<{ id: string }>();

  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', id],
    queryFn: () => lessonsService.getById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Carregando lição...</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Lição não encontrada</p>
      </div>
    );
  }

  const content = lesson.content || {};

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            {getTypeLabel(lesson.type)}
          </span>
          <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
            {getLevelLabel(lesson.level)}
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
        <p className="text-lg text-muted-foreground">{lesson.description}</p>

        <div className="flex items-center space-x-6 mt-6 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>{lesson.estimatedDuration} minutos</span>
          </div>
          <div className="flex items-center space-x-2">
            <Book className="h-4 w-4" />
            <span>{(lesson as any).exercises?.length || 0} exercícios</span>
          </div>
          {lesson.userProgress && (
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Progresso: {lesson.userProgress.progress}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Introduction */}
      {content.introduction && (
        <Card>
          <CardHeader>
            <CardTitle>Introdução</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed">{content.introduction}</p>
          </CardContent>
        </Card>
      )}

      {/* Objectives */}
      {content.objectives && content.objectives.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Objetivos de Aprendizagem</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {content.objectives.map((objective: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Content Sections */}
      {content.sections && content.sections.length > 0 && (
        <div className="space-y-4">
          {content.sections.map((section: any, index: number) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="leading-relaxed">{section.content}</p>

                {section.examples && section.examples.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Exemplos:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {section.examples.map((example: string, i: number) => (
                        <li key={i}>{example}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {section.tips && section.tips.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-blue-900 dark:text-blue-100">💡 Dicas:</h4>
                    <ul className="space-y-1 text-blue-800 dark:text-blue-200">
                      {section.tips.map((tip: string, i: number) => (
                        <li key={i}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Exercícios */}
      {(lesson as any).exercises && (lesson as any).exercises.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Exercícios Práticos</CardTitle>
            <CardDescription>{(lesson as any).exercises.length} exercícios to test your knowledge</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(lesson as any).exercises.map((exercise: any, index: number) => (
                <div key={exercise.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Exercício {index + 1}</span>
                    <span className="text-xs px-2 py-1 bg-secondary rounded">{exercise.type}</span>
                  </div>
                  <p className="font-medium mb-4">{exercise.question}</p>

                  {exercise.options?.choices && (
                    <div className="space-y-2">
                      {exercise.options.choices.map((choice: string, i: number) => (
                        <div
                          key={i}
                          className="border rounded p-3 hover:bg-accent cursor-pointer transition-colors"
                        >
                          {choice}
                        </div>
                      ))}
                    </div>
                  )}

                  {exercise.hint && (
                    <p className="text-sm text-muted-foreground mt-3">💡 Dica: {exercise.hint}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {content.summary && (
        <Card>
          <CardHeader>
            <CardTitle>Resumo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed">{content.summary}</p>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-4">
        <Button size="lg" className="flex-1">
          Iniciar Lição
        </Button>
        <Button size="lg" variant="outline">
          Salvar para Depois
        </Button>
      </div>
    </div>
  );
}
