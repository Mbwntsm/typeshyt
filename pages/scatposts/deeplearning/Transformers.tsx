import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import Roadmap from "../../markdowns/deeplearning/Roadmap.md?raw"


function Transformers() {
  return (
    <>
      <MarkdownRenderer content={Roadmap} />
    </>
  )
}

export default Transformers