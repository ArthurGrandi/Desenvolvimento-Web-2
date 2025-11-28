import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author_id: string;
  author_name: string;
  author_avatar?: string;
  created_at: string;
  likes: number;
  liked_by: string[];
  cover_image?: string;
}

interface PostsContextType {
  posts: Post[];
  createPost: (post: Omit<Post, 'id' | 'created_at' | 'likes' | 'liked_by'>) => void;
  updatePost: (id: string, post: Partial<Post>) => void;
  deletePost: (id: string) => void;
  toggleLike: (postId: string, userId: string) => void;
  getPostById: (id: string) => Post | undefined;
  getPostsByAuthor: (authorId: string) => Post[];
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

const initialPosts: Post[] = [
  {
    id: '1',
    title: 'Como criar um blog moderno com React',
    content: 'React é uma das bibliotecas mais populares para desenvolvimento frontend. Neste artigo, vamos explorar como criar um blog moderno usando React, TypeScript e Tailwind CSS.\n\nPrimeiro, precisamos entender os conceitos fundamentais do React: componentes, estado e props. Componentes são blocos de construção reutilizáveis que tornam nosso código mais organizado e manutenível.\n\nDepois, vamos implementar funcionalidades como sistema de posts, comentários e likes. O importante é manter o código limpo e seguir as melhores práticas da comunidade React.',
    excerpt: 'Aprenda a criar um blog completo usando React, TypeScript e Tailwind CSS',
    author_id: 'demo-user',
    author_name: 'Maria Silva',
    author_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 42,
    liked_by: [],
  },
  {
    id: '2',
    title: 'TypeScript: Por que você deveria usar',
    content: 'TypeScript tem se tornado cada vez mais popular no ecossistema JavaScript. Mas por que tantos desenvolvedores estão migrando para TypeScript?\n\nA resposta está na segurança de tipos e nas ferramentas de desenvolvimento que o TypeScript oferece. Com tipos estáticos, podemos detectar erros antes mesmo de executar o código.\n\nAlém disso, a experiência de desenvolvimento melhora significativamente com autocomplete inteligente, refatoração segura e documentação inline. Seu código fica mais robusto e fácil de manter.',
    excerpt: 'Descubra os benefícios do TypeScript e por que vale a pena aprender',
    author_id: 'demo-user-2',
    author_name: 'João Santos',
    author_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 28,
    liked_by: [],
  },
  {
    id: '3',
    title: 'Design System: A base para produtos escaláveis',
    content: 'Um design system bem estruturado é fundamental para criar produtos digitais escaláveis e consistentes. Ele define padrões de design, componentes reutilizáveis e diretrizes de uso.\n\nCom um design system, diferentes times podem trabalhar de forma mais eficiente, mantendo a consistência visual e de experiência em todo o produto.\n\nAlém disso, facilita a manutenção e evolução do produto ao longo do tempo. Tokens de design, componentes compartilhados e documentação clara são essenciais para o sucesso de um design system.',
    excerpt: 'Entenda a importância de um design system para produtos digitais',
    author_id: 'demo-user',
    author_name: 'Maria Silva',
    author_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 35,
    liked_by: [],
  },
];

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const storedPosts = localStorage.getItem('mockPosts');
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      setPosts(initialPosts);
      localStorage.setItem('mockPosts', JSON.stringify(initialPosts));
    }
  }, []);

  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem('mockPosts', JSON.stringify(newPosts));
  };

  const createPost = (post: Omit<Post, 'id' | 'created_at' | 'likes' | 'liked_by'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      likes: 0,
      liked_by: [],
    };
    savePosts([newPost, ...posts]);
  };

  const updatePost = (id: string, updatedPost: Partial<Post>) => {
    const newPosts = posts.map(post => 
      post.id === id ? { ...post, ...updatedPost } : post
    );
    savePosts(newPosts);
  };

  const deletePost = (id: string) => {
    savePosts(posts.filter(post => post.id !== id));
  };

  const toggleLike = (postId: string, userId: string) => {
    const newPosts = posts.map(post => {
      if (post.id === postId) {
        const hasLiked = post.liked_by.includes(userId);
        return {
          ...post,
          likes: hasLiked ? post.likes - 1 : post.likes + 1,
          liked_by: hasLiked 
            ? post.liked_by.filter(id => id !== userId)
            : [...post.liked_by, userId],
        };
      }
      return post;
    });
    savePosts(newPosts);
  };

  const getPostById = (id: string) => posts.find(post => post.id === id);
  
  const getPostsByAuthor = (authorId: string) => 
    posts.filter(post => post.author_id === authorId);

  return (
    <PostsContext.Provider value={{ 
      posts, 
      createPost, 
      updatePost, 
      deletePost, 
      toggleLike,
      getPostById,
      getPostsByAuthor,
    }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};
