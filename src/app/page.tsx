import { getN8nPosts } from './actions/reddit';
import { Navbar } from '@/components/Navbar';
import { NewsCard } from '@/components/NewsCard';

export default async function Home() {
  const posts = await getN8nPosts();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-8">
          {/* Hero Section */}
          <div className="flex flex-col gap-4 text-center max-w-2xl mx-auto mb-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Community Highlights
            </h1>
            <p className="text-muted-foreground text-lg">
              The top discussions, workflows, and ideas from r/n8n this week.
            </p>
          </div>

          {/* Grid */}
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <div className="text-xl font-medium">No posts found</div>
              <p>Could not fetch data from Reddit. Please try again later.</p>
            </div>
          )}
        </div>
      </main>
      
      <footer className="py-6 border-t border-white/5 text-center text-sm text-muted">
        <p>© {new Date().getFullYear()} N8N Feed. Unofficial viewer.</p>
      </footer>
    </div>
  );
}
