import { Routes, Route } from "react-router-dom";

import Ssh_auth from "../pages/scatposts/Ssh_auth";
import Git_pr  from "../pages/scatposts/Git_pr";
import Redact  from "../pages/scatposts/Redact";
import Venv from "../pages/scatposts/Venv"
import Machinelearning from "../pages/scatposts/Machinelearning";
import Oops from "../pages/scatposts/Oops"
import Mermaidmarkdown from "../pages/scatposts/Mermaidmarkdown"
import PersonalfileRegistry from "../pages/scatposts/PersonalfileRegistry"
import Pandas from "../pages/scatposts/machinelearning/Pandas"
import Numpy from "../pages/scatposts/machinelearning/Numpy"
import Scikitlearn from "../pages/scatposts/machinelearning/Scikitlearn"
import Matplot from "../pages/scatposts/machinelearning/Matplot"
import Seaborn from "../pages/scatposts/machinelearning/Seaborn"
import Traintest from "../pages/scatposts/machinelearning/Traintest"
import Transformers from "../pages/scatposts/deeplearning/Transformers"



function ScatRoutes() {
  return (
    <Routes>
      <Route path="/scat/ssh_auth" element={<Ssh_auth />} />
      <Route path="/scat/git_pr" element={<Git_pr />} />
      <Route path="/scat/text_editor" element={<Redact />} />
      <Route path="/scat/venv" element={<Venv/>}/>
      <Route path="/scat/machinelearning" element={<Machinelearning/>}/>
      <Route path="/scat/Oops" element={< Oops/>}/>

      {/* */}
      <Route path ="/scat/mermaidandmarkdown" element={<Mermaidmarkdown/>}/>
      <Route path ="/scat/personalfileregistry" element={<PersonalfileRegistry/>}/>
      
      {/* machinelearning routes */}
      <Route path ="/scat/machinelearning/pandas" element={<Pandas/>}/>
      <Route path ="/scat/machinelearning/numpy" element={<Numpy/>} />
      <Route path ="/scat/machinelearning/scikitlearn" element={<Scikitlearn/>} />
      <Route path ="/scat/machinelearning/matplotlib" element={<Matplot/>} />
      <Route path ="/scat/machinelearning/seaborn" element={<Seaborn/>} />
      <Route path ="/scat/machinelearning/traintest" element={<Traintest/>} />    
      
      {/* deeplearning routes*/}
      <Route path ="/scat/transformers" element={<Transformers/>} />
    </Routes>
  );
}

export default ScatRoutes;