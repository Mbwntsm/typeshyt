import ReactMarkdown from "react-markdown";
import remarkMath from  "remark-math";
import rehypeKatex from "rehype-katex";


export default function MarkdownRenderer({ content }) {
    return (
        <div className="bg-black">
            <article className="prose dark:prose-invert max-w-none">

                <ReactMarkdown remarkPlugins={[remarkMath]}
                               rehypePlugins={[rehypeKatex]}
                    components={{
                        h1: ({ children }) => (
                            <h1 className="text-4xl font-bold text-white mb-6">
                                {children}
                            </h1>
                        ),

                        h2: ({ children }) => (
                            <h2 className="text-2xl font-semibold text-white mt-10 mb-4">
                                {children}
                            </h2>
                        ),

                        h3: ({ children }) => (
                            <h3 className="text-xl font-semibold text-white mt-8 mb-3">
                                {children}
                            </h3>
                        ),
                       h4: ({ children }) => (
                            <h4 className="text-lg font-semibold text-white mt-6 mb-3">
                                {children}
                            </h4>
                        ),

                        p: ({ children }) => (
                            <p className="text-white/60 leading-7 mb-5">
                                {children}
                            </p>
                        ),

                        ul: ({ children }) => (
                            <ul className="text-white/50 list-disc pl-6 space-y-2 mb-5 marker:text-white/30">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="text-white/50 list-decimal pl-6 space-y-2 mb-5 marker:text-white/40">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="text-white/50 pl-1">
                                {children}
                            </li>
                        ),

                        a: ({ href, children }) => (
                            <a
                                href={href}
                                className="text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {children}
                            </a>
                        ),

                        strong: ({ children }) => (
                            <strong className="text-white font-semibold">
                                {children}
                            </strong>
                        ),

                        blockquote: ({ children }) => (
                            <blockquote className="border-l-2 border-white/20 pl-5 text-white/40 italic my-6">
                                {children}
                            </blockquote>
                        ),

                        code: ({ children, className }) => {
                            const isBlock = className?.includes("language-");

                            return (
                                <code
                                    className={
                                        isBlock
                                            ? `${className} text-gray-200`
                                            : "bg-white/[0.08] text-gray-200 px-1.5 py-1 rounded-md text-sm"
                                    }
                                >
                                    {children}
                                </code>
                            );
                        },

                        pre: ({ children }) => (
                            <pre className="!bg-[#111111] border border-white/[0.08] rounded-xl p-5 overflow-x-auto my-6 text-sm leading-7 shadow-sm">
                                {children}
                            </pre>
                        ),

                        hr: () => (
                            <hr className="border-white/10 my-10" />
                        ),

                        table: ({ children }) => (
                            <div className="overflow-x-auto my-6">
                                <table className="w-full text-left text-white/50 border-collapse">
                                    {children}
                                </table>
                            </div>
                        ),

                        th: ({ children }) => (
                            <th className="text-white font-semibold border-b border-white/20 px-4 py-3">
                                {children}
                            </th>
                        ),

                        td: ({ children }) => (
                            <td className="border-b border-white/[0.08] px-4 py-3">
                                {children}
                            </td>
                        ),
                    }}
                >
                    {content}
                </ReactMarkdown>

            </article>
        </div>
    );
}
