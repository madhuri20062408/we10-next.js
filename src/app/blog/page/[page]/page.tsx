import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { notFound } from 'next/navigation';

const POSTS_PER_PAGE = 10;

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

    return Array.from({ length: totalPages }, (_, i) => ({
        page: (i + 1).toString(),
    }));
}

export default async function BlogPagination({ params }: { params: Promise<{ page: string }> }) {
    const { page } = await params;
    const currentPage = parseInt(page);
    const allPostsData = getSortedPostsData();
    const totalPages = Math.ceil(allPostsData.length / POSTS_PER_PAGE);

    if (isNaN(currentPage) || currentPage < 1 || currentPage > totalPages) {
        notFound();
    }

    const currentPosts = allPostsData.slice(
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    );

    return (
        <div className="space-y-12">
            <header className="mb-12">
                <h1 className="text-4xl font-bold mb-4">Blog - Page {currentPage}</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Articles {(currentPage - 1) * POSTS_PER_PAGE + 1} to {Math.min(currentPage * POSTS_PER_PAGE, allPostsData.length)}.
                </p>
            </header>

            <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentPosts.map((post) => (
                    <PostCard key={post.slug} {...post} />
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/blog/page"
            />
        </div>
    );
}
