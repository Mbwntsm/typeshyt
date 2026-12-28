import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import { Link } from "react-router-dom";

import "katex/dist/katex.min.css";

interface MarkdownRendererProps {
    content: string;
}

// Convert fenced Markdown tables into actual Markdown tables.
function preprocessMarkdown(content: string): string {
    return content.replace(
        /```(?:text|markdown|md)?\s*\n([\s\S]*?)```/gi,
        (match, inner) => {
            const trimmed = inner.trim();

            // Detect Markdown table blocks.
            const isTable =
                /^\|.+\|\s*\n\|[\s:|-]+\|/m.test(trimmed);

            if (isTable) {
                return `\n\n${trimmed}\n\n`;
            }

            return match;
        }
    );
}

export default function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {
    const processedContent = preprocessMarkdown(content);

    return (
        <div className="bg-black min-h-screen w-full">
            <article
                className="
                    prose
                    prose-invert
                    prose-lg
                    max-w-none
                    px-4 md:px-8
                    py-8

                    prose-headings:text-white
                    prose-p:text-white/70
                    prose-li:text-white/65
                    prose-strong:text-white

                    prose-hr:border-white/10
                    prose-blockquote:border-l-blue-500
                    prose-blockquote:text-white/60

                    prose-a:text-blue-400
                    prose-a:no-underline
                    hover:prose-a:underline

                    prose-code:text-gray-200
                    prose-code:bg-white/[0.08]
                    prose-code:rounded-md
                    prose-code:px-1
                    prose-code:py-0.5
                    prose-code:before:content-none
                    prose-code:after:content-none

                    prose-pre:bg-[#111111]
                    prose-pre:border
                    prose-pre:border-white/10
                    prose-pre:rounded-xl

                    prose-table:text-white/70
                    prose-th:text-white
                    prose-td:border-white/10
                "
            >
                <ReactMarkdown
                    remarkPlugins={[
                        remarkGfm,
                        remarkMath,
                    ]}
                    rehypePlugins={[
                        rehypeKatex,
                    ]}
                    components={{

                        // Headings
                        h1: ({ children }) => (
                            <h1 className="
                                text-3xl md:text-4xl
                                font-bold
                                text-white
                                mt-12 mb-6
                                leading-tight
                            ">
                                {children}
                            </h1>
                        ),

                        h2: ({ children }) => (
                            <h2 className="
                                text-2xl md:text-3xl
                                font-semibold
                                text-white
                                mt-12 mb-5
                                pb-3
                                border-b border-white/10
                            ">
                                {children}
                            </h2>
                        ),

                        h3: ({ children }) => (
                            <h3 className="
                                text-xl md:text-2xl
                                font-semibold
                                text-white
                                mt-9 mb-4
                            ">
                                {children}
                            </h3>
                        ),

                        h4: ({ children }) => (
                            <h4 className="
                                text-lg font-semibold
                                text-white
                                mt-7 mb-3
                            ">
                                {children}
                            </h4>
                        ),

                        // Paragraphs
                        p: ({ children }) => (
                            <p className="
                                text-white/70
                                leading-8
                                mb-5
                                text-[15px] md:text-base
                            ">
                                {children}
                            </p>
                        ),

                        // Lists
                        ul: ({ children }) => (
                            <ul className="
                                list-disc
                                pl-6
                                space-y-2
                                mb-6
                                marker:text-blue-400
                            ">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="
                                list-decimal
                                pl-6
                                space-y-2
                                mb-6
                                marker:text-blue-400
                            ">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="
                                text-white/70
                                pl-1
                                leading-7
                            ">
                                {children}
                            </li>
                        ),

                        // Links
                        // Links
a: ({ href, children, ...props }) => {
    const isInternal = href?.startsWith("/");

    if (isInternal) {
        return (
            <Link
                to={href}
                className="
                    text-blue-400
                    hover:text-blue-300
                    underline
                    underline-offset-4
                "
            >
                {children}
            </Link>
        );
    }

    return (
        <a
            href={href}
            className="
                text-blue-400
                hover:text-blue-300
                underline
                underline-offset-4
            "
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        >
            {children}
        </a>
    );
},

                        // Bold
                        strong: ({ children }) => (
                            <strong className="
                                text-white
                                font-semibold
                            ">
                                {children}
                            </strong>
                        ),

                        // Italic
                        em: ({ children }) => (
                            <em className="text-white/80 italic">
                                {children}
                            </em>
                        ),

                        // Blockquotes
                        blockquote: ({ children }) => (
                            <blockquote className="
                                border-l-4
                                border-blue-500
                                bg-blue-500/[0.05]
                                rounded-r-lg
                                pl-5 py-3
                                my-7
                                text-white/70
                            ">
                                {children}
                            </blockquote>
                        ),

                        // Inline code and code blocks
                        code: ({ children, className }) => {
                            const isBlock =
                                className?.includes("language-");

                            return (
                                <code
                                    className={
                                        isBlock
                                            ? "text-gray-200"
                                            : `
                                                bg-white/[0.08]
                                                text-blue-300
                                                px-1.5 py-1
                                                rounded-md
                                                text-sm
                                            `
                                    }
                                >
                                    {children}
                                </code>
                            );
                        },

                        // Code block container
                        pre: ({ children }) => (
                            <pre className="
                                !bg-[#111111]
                                border border-white/[0.10]
                                rounded-xl
                                p-5
                                overflow-x-auto
                                my-7
                                text-sm
                                leading-7
                                shadow-lg
                            ">
                                {children}
                            </pre>
                        ),

                        // Horizontal divider
                        hr: () => (
                            <hr className="
                                border-white/10
                                my-12
                            " />
                        ),

                        // Tables
                        table: ({ children }) => (
                            <div className="
                                overflow-x-auto
                                my-8
                                rounded-xl
                                border border-white/10
                                w-full
                            ">
                                <table className="
                                    w-full
                                    text-left
                                    text-white/70
                                    border-collapse
                                    text-sm
                                    md:text-base
                                ">
                                    {children}
                                </table>
                            </div>
                        ),

                        thead: ({ children }) => (
                            <thead className="bg-white/[0.07]">
                                {children}
                            </thead>
                        ),

                        tbody: ({ children }) => (
                            <tbody className="
                                divide-y
                                divide-white/[0.08]
                            ">
                                {children}
                            </tbody>
                        ),

                        tr: ({ children }) => (
                            <tr className="
                                hover:bg-white/[0.04]
                                transition-colors
                            ">
                                {children}
                            </tr>
                        ),

                        th: ({ children }) => (
                            <th className="
                                text-white
                                font-semibold
                                px-4 py-3
                                border-b border-white/10
                                whitespace-nowrap
                            ">
                                {children}
                            </th>
                        ),

                        td: ({ children }) => (
                            <td className="
                                px-4 py-3
                                border-b border-white/[0.08]
                                whitespace-nowrap
                            ">
                                {children}
                            </td>
                        ),

                    }}
                >
                    {processedContent}
                </ReactMarkdown>
            </article>
        </div>
    );
}
