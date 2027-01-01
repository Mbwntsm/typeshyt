import MarkdownRenderer from "../../../src/components/MarkdownRenderer";
import testMarkdown from "./pytorch.md?raw"

export default function Pytorch() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}