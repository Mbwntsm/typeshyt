import {  Imagie, ImagieCenter } from '../../src/components/Imagie';
import Paragraph from '../../src/components/Paragarph'
import Title from '../../src/components/Title';
import goldenboy from "../showposts/posters/goldenboy1995.jpg"
import { useEffect, useState } from 'react';


function Goldenboy(){
  

  return (
    <>
       <Title
        title='GOLDENBOY'   
        date='November 29, 2026' />
      
      <ImagieCenter src={goldenboy} alt='poster'></ImagieCenter>

      <h1 className="text-white">GOLDENBOY 1995 (Ecchi)</h1>
      <Paragraph>

BBBANGER! I loved it. Genuinely so entertaining and surprisingly educational. If you're ever feeling down, unmotivated, or just having a rough time in life, I'd 100% recommend giving this show a watch, man.

The main character is a fu#king genius and horny as hell, and that's what makes him so damn hilarious. Even though it has only 6 episodes, every single one is an absolute BANGERRR. It's such a fun, wholesome, and ridiculously entertaining anime.

Honestly, my only complaint is... WHY THE HELL DOES THIS MASTERPIECE HAVE ONLY 6 EPISODES?! I NEED MORE! 

<p className='text-lime-400'>study study study study!</p>

</Paragraph>


    </>
  )
}

export default Goldenboy;