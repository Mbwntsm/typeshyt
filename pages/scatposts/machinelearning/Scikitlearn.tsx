import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import scikitlearn from "../../markdowns/machinelearningtools/scikitlearn.md?raw"

function Scikitlearn() {
  return (
    <>
      <MarkdownRenderer content={scikitlearn} />
    </>
  )
}

export default Scikitlearn