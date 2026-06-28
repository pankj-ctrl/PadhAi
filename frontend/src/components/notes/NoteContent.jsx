import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


function NoteContent({ content }) {

    return (

        <div className="bg-[#111827] rounded-3xl border border-gray-800 shadow-xl">

            {/* Header */}

            <div className="border-b border-gray-800 px-10 py-6">

                <h2 className="text-2xl font-bold text-cyan-400">

                    📘 Study Notes

                </h2>

                <p className="text-gray-400 mt-2">

                    Read carefully and revise regularly.

                </p>

            </div>

            {/* Markdown */}

            <div className="p-10" id="note-content">

                <article

                    className="

                    prose

                    prose-invert

                    prose-lg

                    max-w-none

                    prose-headings:text-cyan-400

                    prose-headings:font-bold

                    prose-headings:scroll-mt-24

                    prose-p:text-gray-300

                    prose-p:leading-8

                    prose-strong:text-white

                    prose-a:text-cyan-400

                    prose-li:text-gray-300

                    prose-li:marker:text-cyan-400

                    prose-code:text-cyan-300

                    prose-code:before:content-none

                    prose-code:after:content-none

                    prose-pre:bg-[#0F172A]

                    prose-pre:border

                    prose-pre:border-gray-700

                    prose-pre:rounded-xl

                    prose-blockquote:border-cyan-500

                    prose-blockquote:text-gray-300

                    prose-hr:border-gray-700

                    prose-table:border

                    prose-th:text-white

                    prose-td:text-gray-300

                    "

                >

                    <ReactMarkdown

                        remarkPlugins={[remarkGfm]}

                    >

                        {content}

                    </ReactMarkdown>

                </article>

            </div>

        </div>

    );

}

export default NoteContent;