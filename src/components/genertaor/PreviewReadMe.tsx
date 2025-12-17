import { handelListsMarkDown } from "@/helpers/handelMarkdownSections";
import { useSectionStore } from "@/stores";
import { useMarkdownStore } from "@/stores/MarkdownStore";
import { useCallback, useEffect } from "react";
import Markdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const PreviewReadMe = () => {
  const { sections } = useSectionStore();
  const markdownStore = useMarkdownStore();

  const handelMarkDownCode = useCallback(() => {
    let v = handelListsMarkDown(sections);
    markdownStore.setValue(v);
  }, [sections]);
  const { projectName } = markdownStore.details;
  useEffect(() => handelMarkDownCode(), [sections]);

  return (
    <div className="px-3">
      <Markdown
        components={{
          code({ node, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            return match ? (
              <SyntaxHighlighter
                style={oneDark}
                language={match[1]}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
              <code className="bg-gray-200 p-1 rounded" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {`# ${projectName}\n ${handelListsMarkDown(sections)}`}
      </Markdown>
    </div>
  );
};

export default PreviewReadMe;
