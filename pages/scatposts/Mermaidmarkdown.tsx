import Paragraph from '../../src/components/Paragarph';
import Title from '../../src/components/Title';
import { ImagieBanner } from '../../src/components/Imagie';

import myfirst from '../markdowns/myfirst.md?raw'
import MarkdownRenderer from '../../src/components/MarkdownRenderer';

import { Link } from 'react-router-dom';

function Mermaidmarkdown() {

  return (
    <>
      <Title title='Mermaid and Markdown(.md file)' date='Dec 5, 2026' />
      <Paragraph> <p></p>


        The solution was right in front of me all this time, and yet here I was, looking everywhere else for it.

        Hail Markdown!

        Man, I had no idea this little file format could be so damn useful.

        For the longest time, I was doing everything the hard way. Writing posts manually, adding tags one by one, building custom React components for content, and spending time on things that probably didn't need to be complicated in the first place.

        But I guess those days are finally over.

        Because I just rediscovered Markdown. Well, not exactly rediscovered it, but finally understood how powerful it can be, especially when you bring it into a React environment.

        And honestly, I feel blessed. And a little stupid. Mostly stupid, actually.

        Because this thing was sitting right under my nose the entire time, and I somehow managed to overlook it.

        The funniest part? I wasn't even new to Markdown. I'd already worked with it before while exploring Astro. In fact, moving this website to Astro was something I'd been considering for a while.

        But now I'm thinking... do I even need to?

        Turns out, React handles Markdown pretty well too. So maybe I can stick with what I've already built instead of jumping ship just to solve a problem that had a much simpler solution.

        And here's where things get even more interesting.

        I also stumbled upon Mermaid.js.

        If you haven't heard of it, Mermaid lets you create flowcharts, sequence diagrams, UML diagrams, and other visual representations using nothing but text.

        Seriously. No manually drawing boxes, no dragging arrows around, and no fighting with diagramming tools.

        Just write some code, and boom! You've got a diagram.

        Pretty cool, right?

        So, in this post, let's take a closer look at these two discoveries: Markdown and Mermaid.js, and see how they can make our lives as developers a whole lot easier.

      </Paragraph>



      <MarkdownRenderer content={myfirst} />
      <Paragraph>
        <Link
          to="/scat/mermaidandmarkdown/md_raw_text_file"
          className="text-xl sm:text-1xl font-bold tracking-tight text-blue-500 whitespace-nowrap"
        >
          Raw_.md_file_of_this_post
        </Link></Paragraph>

    </>
  )
}

export default Mermaidmarkdown