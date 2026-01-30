import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog | NextBlog',
    description: 'Browse all our articles on web development, performance, and SEO.',
};

const POSTS_PER_PAGE = 10;

export default function BlogListing() {
    const allPostsData = getSortedPostsData();
    const totalPages = Math.ceil(allPostsData.length / POSTS_PER_PAGE);
    const currentPage = 1;

    const currentPosts = allPostsData.slice(
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    );

    return (
        <div className="space-y-12">
            <header className="mb-12">
                <h1 className="text-4xl font-bold mb-4">Blog</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    All our articles, sorted by date.
                </p>
            </header>

            <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentPosts.map((post) => (
                    <PostCard key={post.slug} {...post} />
                ))}
            </div>

            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    basePath="/blog/page"
                />
            )}
        </div>
    );
}
