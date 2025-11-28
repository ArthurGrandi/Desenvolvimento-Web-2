import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { usePosts } from '@/contexts/PostsContext';
import { useAuth } from '@/contexts/AuthContext';
import { Search, PenSquare } from 'lucide-react';

const Home = () => {
  const { posts, toggleLike } = usePosts();
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter(post => {
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight">
            Bem-vindo ao <span className="bg-gradient-primary bg-clip-text text-transparent">BlogHub</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Compartilhe suas ideias, conecte-se com escritores e descubra histórias incríveis
          </p>
        </div>

        <div className="mx-auto mb-8 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar posts por título ou conteúdo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 shadow-card"
            />
          </div>
        </div>

        {!isAuthenticated && (
          <div className="mx-auto mb-8 max-w-2xl rounded-lg border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="mb-1 text-lg font-semibold">Comece a escrever hoje</h3>
                <p className="text-sm text-muted-foreground">
                  Crie sua conta e compartilhe suas histórias com a comunidade
                </p>
              </div>
              <Link to="/register">
                <Button className="bg-gradient-primary shadow-card hover:shadow-hover transition-all">
                  <PenSquare className="mr-2 h-4 w-4" />
                  Começar
                </Button>
              </Link>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-4xl space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="rounded-lg border bg-card p-12 text-center shadow-card">
              <p className="text-muted-foreground">
                {searchQuery 
                  ? 'Nenhum post encontrado com essa busca'
                  : 'Nenhum post disponível ainda'}
              </p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={() => toggleLike(post.id, user?.id || 'guest')}
                isLiked={post.liked_by.includes(user?.id || 'guest')}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
