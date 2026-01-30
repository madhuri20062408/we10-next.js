import { getPostData, getAllPostSlugs } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import MDXComponents from '@/components/MDXComponents';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import rehypePrism from 'rehype-prism-plus';

interface BlogPostProps {
    params: {
        slug: string;
    };
}

export async function generateStaticParams() {
    const posts = getAllPostSlugs();
    return posts.map((post) => ({
        slug: post.params.slug,
    }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostData(slug);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            publishedTime: post.date,
            authors: [post.author],
            url: `${baseUrl}/blog/${params.slug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
        },
    };
}

export default async function BlogPost({ params }: BlogPostProps) {
    const { slug } = await params;
    let post;
    try {
        post = await getPostData(slug);
    } catch (error) {
        notFound();
    }

    return (
        <article data-testid="blog-post" className="max-w-3xl mx-auto py-12">
            <header className="mb-12 border-b border-gray-200 dark:border-gray-800 pb-8">
                <h1 data-testid="post-title" className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                    {post.title}
                </h1>
                <div className="flex flex-wrap items-center text-gray-500 dark:text-gray-400 text-sm gap-y-2">
                    <span className="flex items-center mr-6">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {post.author}
                    </span>
                    <span className="flex items-center mr-6">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(post.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </span>
                    <span data-testid="reading-time" className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {post.readingTime}
                    </span>
                </div>
            </header>

            <div data-testid="post-content" className="prose prose-lg dark:prose-invert max-w-none">
                <MDXRemote
                    source={post.content}
                    components={MDXComponents}
                    options={{
                        mdxOptions: {
                            rehypePlugins: [rehypePrism],
                        },
                    }}
                />
            </div>

            <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-sm rounded-full font-medium"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            </footer>
        </article>
    );
}
