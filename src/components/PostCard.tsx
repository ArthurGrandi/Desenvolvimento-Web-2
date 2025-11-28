import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, MessageCircle, Calendar } from 'lucide-react';
import { Post } from '@/contexts/PostsContext';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface PostCardProps {
  post: Post;
  onLike: () => void;
  isLiked: boolean;
}

const PostCard = ({ post, onLike, isLiked }: PostCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-hover">
      <Link to={`/post/${post.id}`}>
        <div className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.author_avatar} />
              <AvatarFallback>{post.author_name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">{post.author_name}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {format(new Date(post.created_at), "d 'de' MMMM, yyyy", { locale: ptBR })}
              </div>
            </div>
          </div>

          <h2 className="mb-2 text-2xl font-bold transition-colors group-hover:text-primary">
            {post.title}
          </h2>
          <p className="mb-4 line-clamp-2 text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
      </Link>

      <div className="border-t bg-muted/30 px-6 py-3">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              onLike();
            }}
            className={`gap-2 transition-all ${isLiked ? 'text-destructive' : ''}`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{post.likes}</span>
          </Button>
          <Link to={`/post/${post.id}`}>
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Ler mais
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default PostCard;
