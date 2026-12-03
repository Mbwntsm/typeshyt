import { Routes, Route } from "react-router-dom";

import Show from "./Show"
import Goldenboy from "../pages/showposts/Goldenboy"
import Duckmanshow from "../pages/showposts/Duckmanshow"
import Xavier from "../pages/showposts/Xavier"
import Supernaturals from "../pages/showposts/Supernaturals"
import Smilingfriends from "../pages/showposts/Smilingfriends"
import Stiensgate from "../pages/showposts/Stiensgate"
function ShowRoutes() {
  return (
    <Routes>
      
      <Route path="/shows/goldenboy" element={<Goldenboy />} />
      <Route path="/shows/duckman" element={<Duckmanshow />}/>
      <Route path="/shows/xavier" element={<Xavier/>}/>
      <Route path="/shows/supernaturals" element ={<Supernaturals/>}/>
      <Route path="/shows/smilingfriends" element ={<Smilingfriends/>}/>
      <Route path="/shows/steinsgate" element ={<Stiensgate/>}/>
    </Routes>
  );
}

export default ShowRoutes;