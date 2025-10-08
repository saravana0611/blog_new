import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { HomePage } from './pages/HomePage';
import { PostPage } from './pages/PostPage';
import { AuthorPage } from './pages/AuthorPage';
import { ExplorePage } from './pages/ExplorePage';
import { TrendingPage } from './pages/TrendingPage';
import { SeedButton } from './components/admin/SeedButton';

type Page = 'home' | 'explore' | 'trending' | 'post' | 'author';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentPostId, setCurrentPostId] = useState<string | null>(null);
  const [currentAuthorId, setCurrentAuthorId] = useState<string | null>(null);

  const navigateToPost = (postId: string) => {
    setCurrentPostId(postId);
    setCurrentPage('post');
  };

  const navigateToAuthor = (authorId: string) => {
    setCurrentAuthorId(authorId);
    setCurrentPage('author');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPostClick={navigateToPost} onAuthorClick={navigateToAuthor} />;
      case 'explore':
        return <ExplorePage onPostClick={navigateToPost} onAuthorClick={navigateToAuthor} />;
      case 'trending':
        return <TrendingPage onPostClick={navigateToPost} onAuthorClick={navigateToAuthor} />;
      case 'post':
        return <PostPage postId={currentPostId} onAuthorClick={navigateToAuthor} onBack={() => setCurrentPage('home')} />;
      case 'author':
        return <AuthorPage authorId={currentAuthorId} onPostClick={navigateToPost} onBack={() => setCurrentPage('home')} />;
      default:
        return <HomePage onPostClick={navigateToPost} onAuthorClick={navigateToAuthor} />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <div className="flex">
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              currentPage={currentPage}
              onNavigate={(page) => {
                setCurrentPage(page);
                setSidebarOpen(false);
              }}
            />

            <main className="flex-1 min-h-screen">
              {renderPage()}
            </main>
          </div>

          <SeedButton />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
