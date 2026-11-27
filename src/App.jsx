import Homepage from "./components/templates/Homepage";
import { Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout";
import Skills from "./components/templates/Skills.jsx";
import Projects from "./components/templates/Projects.jsx";

function App() {
  console.log("main app");

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/my_projects" element={<Projects />} />
        </Routes>

        {/* <Homepage /> */}
      </Layout>
    </>
  );
}

export default App;
