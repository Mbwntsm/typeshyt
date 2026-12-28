import MarkdownRenderer from "../../src/components/MarkdownRenderer";


const testMarkdown = `


[NN, CNN, RNN, LSTM, TRANSFORMERS & NLP](/scat/transformers)

[Derivative](/scat/notes/derivative)

[Machine Learning](/scat/machinelearning)

[Communtication Protocols](/notes/networking/communicationprotocols)

[Oops](/scat/oops)

[Markdown and Mermaid](/scat/mermaidandmarkdown)

[Python Virtual Environment venv](/scat/venv)
`;



export default function Notes() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}