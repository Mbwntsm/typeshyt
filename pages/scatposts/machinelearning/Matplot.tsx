import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import matplot from "../../markdowns/machinelearningtools/matplot.md?raw"


function Numpy() {
  return (
    <>
      <MarkdownRenderer content={matplot} />
    </>
  )
}

export default Numpy