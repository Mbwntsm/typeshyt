import MarkdownRenderer from "../../src/components/MarkdownRenderer";


const testMarkdown = `

[Vaibhav](/featured/vaibhav)

[Tanmay](/featured/tanmay)

[Chitransh](/featured/chitransh)

[Arjun](/featured/arjun)

[Rishi](/featured/rishi)

[Anvket](/featured/aniket)

[Metro](/featured/metro)

[Nolan](/featured/nolyssey)

[SoundTracks](/featured/soundtracks)

`;



export default function Featuredd() {
  return (<>
    <div className="bg-black text-white min-h-screen p-4 md:p-10">
      <MarkdownRenderer content={testMarkdown} />
    </div>
   </>
  );
}