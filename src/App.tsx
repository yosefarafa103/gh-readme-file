import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { Home, Header, Generator } from "./components";
import { handelListsMarkDown } from "./helpers/handelMarkdownSections";
import BodyWrapper from "./components/BodyWrapper";

function App() {
  return (
    <Router>
      <Header />
      <BodyWrapper>
        <Routes>
          <Route>
            <Route index path="/" element={<Generator />} />
          </Route>
        </Routes>
      </BodyWrapper>
    </Router>
  );
}

export default App;
