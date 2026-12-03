import {  Imagie, ImagieCenter } from '../../src/components/Imagie';
import Paragraph from '../../src/components/Paragarph'
import Title from '../../src/components/Title';
import supernaturals from "../showposts/posters/supernatural2.jpg"
import { useEffect, useState } from 'react';

function Supernaturals(){
  return(<>
  <Title 
    title='Supernaturals'
    date ="November 30, 2026"
  />
    <ImagieCenter src={supernaturals } alt='supernatural poster'></ImagieCenter>
    <Paragraph> I am still watching...</Paragraph>
  </>

  )
}

export default Supernaturals