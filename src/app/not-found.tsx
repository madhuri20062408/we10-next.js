import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center py-24 text-center">
            <h1 className="text-9xl font-extrabold text-blue-600 dark:text-blue-400 mb-8">404</h1>
            <h2 data-testid="not-found-message" className="text-3xl font-bold mb-4">
                Oops! Page not found.
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-md">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
                href="/"
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
                Go Back Home
            </Link>
        </div>
    );
}
