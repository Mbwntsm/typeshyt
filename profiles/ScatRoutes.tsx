import { Routes, Route } from "react-router-dom";

import Scat from "./Scat";
import Ssh_auth from "../pages/scatposts/Ssh_auth";
import Git_pr  from "../pages/scatposts/Git_pr";
import Redact  from "../pages/scatposts/Redact";
import Venv from "../pages/scatposts/Venv"
import Machinelearning from "../pages/scatposts/Machinelearning";

function ScatRoutes() {
  return (
    <Routes>
      <Route path="/scat" element={<Scat />} />
      <Route path="/scat/ssh_auth" element={<Ssh_auth />} />
      <Route path="/scat/git_pr" element={<Git_pr />} />
      <Route path="/scat/text_editor" element={<Redact />} />
      <Route path="/scat/venv" element={<Venv/>}/>
      <Route path="/scat/machinelearning" element={<Machinelearning/>}/>
    </Routes>
  );
}

export default ScatRoutes;