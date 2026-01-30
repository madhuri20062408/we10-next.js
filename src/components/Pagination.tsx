import Link from 'next/link';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    basePath: string;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;

    return (
        <div data-testid="pagination" className="flex justify-center space-x-4 mt-12 pb-12">
            {!isFirstPage && (
                <Link
                    href={`${basePath}/${currentPage - 1}`}
                    data-testid="pagination-prev"
                    className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                    Previous
                </Link>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                    key={page}
                    href={`${basePath}/${page}`}
                    data-testid={`pagination-page-${page}`}
                    className={`px-4 py-2 rounded border ${currentPage === page
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition'
                        }`}
                >
                    {page}
                </Link>
            ))}

            {!isLastPage && (
                <Link
                    href={`${basePath}/${currentPage + 1}`}
                    data-testid="pagination-next"
                    className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                    Next
                </Link>
            )}
        </div>
    );
}
