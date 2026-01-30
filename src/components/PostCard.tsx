import Link from 'next/link';

interface PostCardProps {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
}

export default function PostCard({ slug, title, excerpt, date }: PostCardProps) {
    return (
        <div
            data-testid={`post-card-${slug}`}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col h-full"
        >
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {new Date(date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                })}
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100">
                <Link href={`/blog/${slug}`} className="hover:text-blue-600 dark:hover:text-blue-400 italic font-mono decoration-dotted underline decoration-1 underline-offset-4">
                    {title}
                </Link>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow line-clamp-3">
                {excerpt}
            </p>
            <Link
                href={`/blog/${slug}`}
                data-testid={`read-more-${slug}`}
                className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
                Read More
                <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                    />
                </svg>
            </Link>
        </div>
    );
}
