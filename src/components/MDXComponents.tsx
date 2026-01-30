import Image from 'next/image';

const MDXComponents = {
    img: (props: any) => (
        <span className="relative block my-8">
            <Image
                {...props}
                width={800}
                height={450}
                layout="responsive"
                objectFit="cover"
                className="rounded-lg shadow-md"
                data-testid="optimized-image"
            />
        </span>
    ),
    pre: (props: any) => (
        <pre {...props} data-testid="code-block" className="rounded-lg overflow-hidden my-6 border border-gray-200 dark:border-gray-700 shadow-sm" />
    ),
    h1: (props: any) => <h1 {...props} className="text-4xl font-extrabold mt-12 mb-6 text-gray-900 dark:text-gray-100 tracking-tight" />,
    h2: (props: any) => <h2 {...props} className="text-3xl font-bold mt-10 mb-4 text-gray-900 dark:text-gray-100 tracking-tight" />,
    h3: (props: any) => <h3 {...props} className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-gray-100" />,
    p: (props: any) => <p {...props} className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6" />,
    ul: (props: any) => <ul {...props} className="list-disc list-inside mb-6 space-y-2 text-gray-700 dark:text-gray-300" />,
    ol: (props: any) => <ol {...props} className="list-decimal list-inside mb-6 space-y-2 text-gray-700 dark:text-gray-300" />,
    li: (props: any) => <li {...props} className="text-lg" />,
    strong: (props: any) => <strong {...props} className="font-bold text-gray-900 dark:text-gray-100" />,
    code: (props: any) => (
        <code
            {...props}
            className={`bg-gray-100 dark:bg-gray-800 rounded px-1.5 py-0.5 font-mono text-sm text-pink-600 dark:text-pink-400 ${props.className || ''}`}
        />
    ),
};

export default MDXComponents;
