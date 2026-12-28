import MarkdownRenderer from "../../src/components/MarkdownRenderer";


const testMarkdown = `

[System Design Repository](https://github.com/karanpratapsingh/system-design)

[Data Preprocessing and Cleaning](https://github.com/ahmed18-cyber/Data-Preprocessing-Cleaning)

[Machine Learning Road](https://github.com/yanshengjia/ml-road)
`;



export default function Forks() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}