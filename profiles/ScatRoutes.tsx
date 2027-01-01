import { Routes, Route } from "react-router-dom";

import Xkcd from "../pages/scatposts/Xkcd"
import Featuredd from "../pages/scatposts/Featuredd"
import Showss from "../pages/scatposts/Showss"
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
import Fullbackpropagation from "../pages/markdowns/deeplearning/Fullbackpropagation"
import Neuralnetworks from "../pages/markdowns/deeplearning/Neuralnetworks";
import Cnn from "../pages/markdowns/deeplearning/Cnn";
import Pytorch from "../pages/markdowns/deeplearning/Pytorch"
import Derivative from "../pages/markdowns/maths/Derivative";
import Backpropagation_code from "../pages/markdowns/deeplearning/Backpropgation_code";
import Mathss from "../pages/scatposts/Mathss"
import Notes from "../pages/scatposts/Notes";
import CommunicationProtocols from "../pages/markdowns/networking/Communicationprotocols";
import Forks from "../pages/scatposts/Forks"
import DockerLesson from "../pages/notes/DockerLesson";
import KubernetesLesson from "../pages/notes/KubernetesLesson";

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
      <Route path ="/scat/maths" element= {<Mathss/>}/>
      
      {/* machinelearning routes */}
      <Route path ="/scat/machinelearning/pandas" element={<Pandas/>}/>
      <Route path ="/scat/machinelearning/numpy" element={<Numpy/>} />
      <Route path ="/scat/machinelearning/scikitlearn" element={<Scikitlearn/>} />
      <Route path ="/scat/machinelearning/matplotlib" element={<Matplot/>} />
      <Route path ="/scat/machinelearning/seaborn" element={<Seaborn/>} />
      <Route path ="/scat/machinelearning/traintest" element={<Traintest/>} />    
      
      {/* deeplearning routes*/}
      <Route path ="/scat/transformers" element={<Transformers/>} />
      <Route path = "/scat/deeplearning/backpropagation" element={<Fullbackpropagation/>}/>
      <Route path = "/scat/deeplearning/neuralnetworks" element = {<Neuralnetworks/>}/>
      <Route path = "/scat/deeplearning/pytorch" element = {<Pytorch/>}/>
      <Route path = "/scat/deeplearning/cnn" element = {<Cnn/>}/>
      <Route path = "/scat/deeplearning/bb_code" element = {<Backpropagation_code/>}/>

      {/* notes */}
      <Route path = "/scat/notes" element = {<Notes/>}/>
      <Route path ="/scat/notes/derivative" element={<Derivative/>}/>
      <Route path ="/scat/notes/docker" element={<DockerLesson/>}/>
      <Route path ="/scat/notes/kubernetes" element={<KubernetesLesson/>}/>

      {/* shows */}
      <Route path="/show" element={<Showss/>}/>

      {/* featured */}
      <Route path="/feature" element = {<Featuredd/>}/>
      

      {/* xkcd */}
      <Route path="/todaysxkcd" element={<Xkcd/>}/>

      {/* networking */}
      <Route path="/notes/networking/communicationprotocols" element ={<CommunicationProtocols/>}/>

      {/* FORKS*/}
      <Route path="/scat/forks" element ={<Forks/>}/>
 
      
    </Routes>
  );
}

export default ScatRoutes;