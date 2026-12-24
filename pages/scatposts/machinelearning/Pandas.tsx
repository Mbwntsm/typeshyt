import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import pandas from "../../markdowns/machinelearningtools/pandas.md?raw"

function Pandas() {
  return (
    <>
      <MarkdownRenderer content={pandas} />
    </>
  )
}

export default Pandas