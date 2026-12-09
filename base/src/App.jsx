import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import Tasks from "./pages/Tasks";
import Docs from "./pages/Docs";
import Students from "./pages/Students";
import { useAppStore } from "./context/app.context";

function App() {
  const data = useAppStore();
  console.log(data);

  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tasks" Component={Tasks} />
            <Route path="/docs" Component={Docs} />
            <Route path="/students" Component={Students} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

// react context api
// -> provider -> data
// -> consumer -> useContext(context) -> convet to hook -> useHook
