import {  Imagie, ImagieCenter } from '../../src/components/Imagie';
import Paragraph from '../../src/components/Paragarph'
import Title from '../../src/components/Title';
import xaviour1 from "../showposts/posters/xaviour1.png"

function Xavier(){
  return(
    <>
      <Title
        title='Xavier The Renegade Angle '
        date='November 29, 2026'
      />

      <ImagieCenter
        src={xaviour1 }
        alt='Smiling Friends poster'
      />

      <div style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "25px"
      }}>
        <button
          className="watch-btn"
          onClick={() => window.location.href = "https://www.adultswim.com/videos/xavier-renegade-angel"}
        >
          Watch Xavier
        </button>
      </div>

      <style>
        {`
          .watch-btn {
            background: #e50914;
            color: white;
            padding: 14px 30px;
            border: none;
            border-radius: 10px;
            font-size: 17px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(229, 9, 20, 0.3);
          }

          .watch-btn:hover {
            background: #ff1f2b;
            transform: scale(1.08) translateY(-4px);
            box-shadow: 0 8px 22px rgba(229, 9, 20, 0.5);
          }

          .watch-btn:active {
            transform: scale(0.96);
          }
        `}
      </style>
    </>
  )
}

export default Xavier;