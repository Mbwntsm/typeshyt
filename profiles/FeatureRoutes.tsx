import { Routes, Route } from "react-router-dom";

import Rishi from "../featured/Rishi";
import Vaibhav from "../featured/Vaibhav"
import Tanmay from "../featured/Tanmay"
import Arjun from "../featured/Arjun"

function FeaturedRoutes() {
  return (
    <Routes>
      <Route path="/featured/rishi" element={<Rishi />} />
      <Route path="/featured/vaibhav" element ={<Vaibhav/>}/>
      <Route path="/featured/tanmay" element ={<Tanmay/>}/>
      <Route path="/featured/arjun" element ={<Arjun/>}/>
      </Routes>
  );
}

export default FeaturedRoutes;