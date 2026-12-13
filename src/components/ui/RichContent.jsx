import DOMPurify from "dompurify";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export default function RichContent({ content = "" }) {
  if (/<\/?[a-z][\s\S]*>/i.test(content)) {
    return (
      <div
        className="rich-content"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(content, {
            USE_PROFILES: { html: true },
            FORBID_ATTR: ["style"],
          }),
        }}
      />
    );
  }
  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>;
}
