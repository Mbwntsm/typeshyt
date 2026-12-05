import Paragraph from '../../src/components/Paragarph';
import Title from '../../src/components/Title';
import { Imagie, ImagieCenter, ImagieBanner } from '../../src/components/Imagie';

import Hank from "../zimages/gifs/shocked-breaking-bad.gif"
import brainfog from "../zimages/gifs/brain-drugs.gif"

function Oops(){

  return(
    <>
    <Title title='Object Oriented Programming and python build system' date='Dec 5, 2026'/>
     <ImagieBanner src={brainfog} alt='brain-fog.gif'/>
    </>
  )
}

export default Oops