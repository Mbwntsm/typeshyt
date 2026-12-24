import MarkdownRenderer from '../../src/components/MarkdownRenderer';
import Title from "../../src/components/Title"
import content from "../markdowns/personal_file_registry_using_md.md?raw";

function PersonalfileRegistry() {
  return (
    <>
      <Title title='Simple file registry milking markdown'
        date='Dec 6, 2026'
      />
      <MarkdownRenderer content={content} />

    </>
  )
}

export default PersonalfileRegistry