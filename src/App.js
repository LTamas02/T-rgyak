// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ItemList from "./ItemList";
import ItemDetails from "./ItemDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ItemList />} />
        <Route path="/itemdetails/:id" element={<ItemDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
