import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import lessonsService from '../services/lessons.service';
import { useAuthStore } from '../store/auth.store';

const generateSchema = z.object({
  topic: z.string().min(3, 'O tópico deve ter pelo menos 3 caracteres'),
  language: z.string().min(1, 'Idioma é obrigatório'),
  level: z.string().min(1, 'Nível é obrigatório'),
  type: z.string().min(1, 'Tipo é obrigatório'),
  duration: z.number().min(5).max(60).optional(),
});

type GenerateForm = z.infer<typeof generateSchema>;

export default function GenerateLessonPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GenerateForm>({
    resolver: zodResolver(generateSchema),
    defaultValues: {
      language: user?.targetLanguage || 'en',
      level: user?.currentLevel || 'B1_INTERMEDIATE',
      duration: 15,
    },
  });

  const generateMutation = useMutation({
    mutationFn: (data: GenerateForm) => lessonsService.generateLesson(data),
    onSuccess: (data) => {
      toast.success('Lição gerada com sucesso!');
      // In a real app, you would save the lesson and navigate to it
      console.log('Generated lesson:', data);
      navigate('/lessons');
    },
    onError: () => {
      toast.error('Falha ao gerar lição');
    },
  });

  const onSubmit = (data: GenerateForm) => {
    generateMutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-primary/10 rounded-full">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">Gerar Lição com IA</h1>
        <p className="text-lg text-muted-foreground">
          Crie uma lição de idiomas personalizada
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Parâmetros da Lição</CardTitle>
          <CardDescription>Conte-nos o que você quer aprender</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="topic" className="text-sm font-medium">
                Tópico *
              </label>
              <Input
                id="topic"
                placeholder="ex.: Reuniões de negócios, Conversas de viagem, Vocabulário de comida"
                {...register('topic')}
                className={errors.topic ? 'border-destructive' : ''}
              />
              {errors.topic && <p className="text-sm text-destructive">{errors.topic.message}</p>}
              <p className="text-xs text-muted-foreground">
                Seja específico sobre o que você quer aprender
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="language" className="text-sm font-medium">
                  Idioma Alvo *
                </label>
                <select
                  id="language"
                  {...register('language')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="en">Inglês</option>
                  <option value="es">Espanhol</option>
                  <option value="fr">Francês</option>
                  <option value="de">Alemão</option>
                  <option value="pt">Português</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="level" className="text-sm font-medium">
                  Nível de Dificuldade *
                </label>
                <select
                  id="level"
                  {...register('level')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="A1_BEGINNER">A1 - Iniciante</option>
                  <option value="A2_ELEMENTARY">A2 - Elementar</option>
                  <option value="B1_INTERMEDIATE">B1 - Intermediário</option>
                  <option value="B2_UPPER_INTERMEDIATE">B2 - Intermediário Avançado</option>
                  <option value="C1_ADVANCED">C1 - Avançado</option>
                  <option value="C2_PROFICIENT">C2 - Proficiente</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="type" className="text-sm font-medium">
                  Tipo de Lição *
                </label>
                <select
                  id="type"
                  {...register('type')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="CONVERSATION">Conversação</option>
                  <option value="VOCABULARY">Vocabulário</option>
                  <option value="GRAMMAR">Gramática</option>
                  <option value="READING">Leitura</option>
                  <option value="WRITING">Escrita</option>
                  <option value="LISTENING">Audição</option>
                  <option value="MIXED">Misto</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="duration" className="text-sm font-medium">
                  Duração (minutos)
                </label>
                <Input
                  id="duration"
                  type="number"
                  min="5"
                  max="60"
                  {...register('duration', { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <strong>🤖 Geração com IA:</strong> Nossa IA criará uma lição completa com:
              </p>
              <ul className="text-sm text-blue-800 dark:text-blue-200 mt-2 space-y-1 ml-4">
                <li>• Objetivos de aprendizagem claros</li>
                <li>• Conteúdo estruturado com exemplos</li>
                <li>• Exercícios práticos adaptados ao seu nível</li>
                <li>• Dicas e contexto cultural</li>
              </ul>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={generateMutation.isPending}
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando Lição...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Gerar Lição
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-muted">
        <CardContent className="pt-6">
          <h3 className="font-medium mb-2">💡 Dicas Profissionais:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Seja específico com seu tópico para melhores resultados</li>
            <li>• Escolha um nível que te desafie sem ser exaustivo</li>
            <li>• Comece com lições curtas (15-20 min) se você é iniciante</li>
            <li>• Você pode regenerar lições com parâmetros diferentes</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
