import MarkdownRenderer from "../../../src/components/MarkdownRenderer"
import seaborn from "../../markdowns/machinelearningtools/seaborn.md?raw"

function Seaborn() {
  return (
    <>
      <MarkdownRenderer content={seaborn} />
    </>
  )
}

export default Seaborn