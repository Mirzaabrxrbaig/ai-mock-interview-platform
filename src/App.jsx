import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages1/Landing";
import FormPage from "./pages1/FormPage";
import Interview from "./pages1/Interview";
import Report from "./pages1/Report";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/form" element={<FormPage />} />

        <Route path="/interview" element={<Interview />} />

        <Route path="/report" element={<Report />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;