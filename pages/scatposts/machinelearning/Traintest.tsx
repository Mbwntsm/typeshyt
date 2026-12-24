import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import traintest from "../../markdowns/machinelearningtools/traintest.md?raw"

function Scikitlearn() {
  return (
    <>
      <MarkdownRenderer content={traintest} />
    </>
  )
}

export default Scikitlearn