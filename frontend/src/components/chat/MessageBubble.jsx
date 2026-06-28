import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter }
from "react-syntax-highlighter";

import { oneDark }
from "react-syntax-highlighter/dist/esm/styles/prism";

function MessageBubble({role,content}){

const isUser=role==="user";

return(

<div
className={`flex mb-6

${isUser?

"justify-end"

:

"justify-start"

}`}

>

<div

className={`rounded-2xl px-5 py-4 max-w-4xl

${

isUser

?

"bg-cyan-500 text-white"

:

"bg-[#1F2937]"

}

`}

>

<ReactMarkdown

remarkPlugins={[remarkGfm]}

components={{

code({inline,className,children,...props}){

const match=/language-(\w+)/.exec(className||'');

return !inline && match?

<SyntaxHighlighter

style={oneDark}

language={match[1]}

PreTag="div"

>

{String(children).replace(/\n$/,'')}

</SyntaxHighlighter>

:

<code>

{children}

</code>

}

}}

>

{content}

</ReactMarkdown>

</div>

</div>

)

}

export default MessageBubble;