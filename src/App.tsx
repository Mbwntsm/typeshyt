import { Routes, Route } from "react-router-dom";
import Home from "../Home"
import Yeat from "../Yeat"
import Homeshows from "../Homeshows"
import Homefeature from  "../Homefeature"
import BlogLayout from "../layouts/BlogLayout";
import ScatRoutes from "../profiles/ScatRoutes";
import ShowRoutes from "../profiles/ShowRoutes";
import FeaturedRoutes from "../profiles/FeatureRoutes";

function App() {
  return (
    <Routes>
      <Route element={<BlogLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shows" element = {<Homeshows/>} />
        <Route path="/featured" element ={<Homefeature/>} />
        <Route path="/yeat" element ={<Yeat/>}/>
        <Route path="/*" element={
          <>
            <ScatRoutes />
            <ShowRoutes/>
            <FeaturedRoutes/>
        
          </>
        } />
      </Route>
    </Routes>
  );
}

export default App;