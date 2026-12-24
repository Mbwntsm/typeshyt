import MarkdownRenderer from "../../src/components/MarkdownRenderer"
import oopsmd from "../markdowns/oops/relations.md?raw"


function Oops() {
  return (
    <>
      <MarkdownRenderer content={oopsmd} />
    </>
  )
}

export default Oops