import { BrowserRouter, Routes, Route } from "react-router-dom";
import Room from "./components/Room";
import Landing from "./components/Landing";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/room" element={<Room />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
