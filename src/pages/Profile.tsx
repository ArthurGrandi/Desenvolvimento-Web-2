import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePosts } from '@/contexts/PostsContext';
import { useAuth } from '@/contexts/AuthContext';
import { PenSquare, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const { getPostsByAuthor, toggleLike } = usePosts();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const userPosts = getPostsByAuthor(user.id);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <Link to="/">
            <Button variant="ghost" size="sm" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao feed
            </Button>
          </Link>

          <div className="mb-8 rounded-lg border bg-card p-8 shadow-card">
            <div className="flex items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h1 className="mb-2 text-3xl font-bold">{user.name}</h1>
                <p className="mb-4 text-muted-foreground">{user.email}</p>
                <div className="flex gap-4 text-sm">
                  <div>
                    <span className="font-semibold">{userPosts.length}</span>
                    <span className="text-muted-foreground"> posts publicados</span>
                  </div>
                  <div>
                    <span className="font-semibold">
                      {userPosts.reduce((sum, post) => sum + post.likes, 0)}
                    </span>
                    <span className="text-muted-foreground"> curtidas recebidas</span>
                  </div>
                </div>
              </div>

              <Link to="/create">
                <Button className="bg-gradient-primary shadow-card hover:shadow-hover transition-all">
                  <PenSquare className="mr-2 h-4 w-4" />
                  Novo Post
                </Button>
              </Link>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Meus Posts</h2>
          </div>

          <div className="space-y-6">
            {userPosts.length === 0 ? (
              <div className="rounded-lg border bg-card p-12 text-center shadow-card">
                <p className="mb-4 text-muted-foreground">
                  Você ainda não publicou nenhum post
                </p>
                <Link to="/create">
                  <Button className="bg-gradient-primary shadow-card hover:shadow-hover transition-all">
                    <PenSquare className="mr-2 h-4 w-4" />
                    Criar meu primeiro post
                  </Button>
                </Link>
              </div>
            ) : (
              userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={() => toggleLike(post.id, user.id)}
                  isLiked={post.liked_by.includes(user.id)}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
