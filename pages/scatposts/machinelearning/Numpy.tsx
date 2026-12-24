import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import numpy from "../../markdowns/machinelearningtools/numpy.md?raw"


function Numpy() {
  return (
    <>
      <MarkdownRenderer content={numpy} />
    </>
  )
}

export default Numpy