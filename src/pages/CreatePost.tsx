import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { usePosts } from '@/contexts/PostsContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const CreatePost = () => {
  const navigate = useNavigate();
  const { createPost } = usePosts();
  const { user, isAuthenticated } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      toast.error('Preencha todos os campos');
      return;
    }

    const excerpt = content.slice(0, 150) + (content.length > 150 ? '...' : '');

    createPost({
      title: title.trim(),
      content: content.trim(),
      excerpt,
      author_id: user!.id,
      author_name: user!.name,
      author_avatar: user!.avatar,
    });

    toast.success('Post criado com sucesso!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <Link to="/">
            <Button variant="ghost" size="sm" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
          </Link>

          <Card className="p-8 shadow-card">
            <h1 className="mb-6 text-3xl font-bold">Criar novo post</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="mb-2 block text-sm font-medium">
                  Título
                </label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Digite o título do seu post"
                  className="text-lg"
                  maxLength={100}
                />
              </div>

              <div>
                <label htmlFor="content" className="mb-2 block text-sm font-medium">
                  Conteúdo
                </label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escreva o conteúdo do seu post..."
                  className="min-h-[400px] resize-none"
                  maxLength={5000}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  {content.length}/5000 caracteres
                </p>
              </div>

              <div className="flex gap-3">
                <Button 
                  type="submit" 
                  className="bg-gradient-primary shadow-card hover:shadow-hover transition-all"
                >
                  Publicar
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => navigate('/')}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default CreatePost;
