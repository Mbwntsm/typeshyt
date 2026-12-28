import MarkdownRenderer from "../../src/components/MarkdownRenderer";


const testMarkdown = `


[Supernatural](/shows/supernatural)

[GOLDEN BOY](/shows/goldenboy)

[Duckman](/shows/Duckman)

[Xavier The Renegade Angle](/shows/xavier)

[Steins;Gate](/shows/steinsgate)

[Smiling Friends](/shows/smilingfriends)
`;



export default function Showss() {
  return (
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
  );
}