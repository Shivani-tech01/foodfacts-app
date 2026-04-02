import { Routes, Route } from "react-router-dom";
import { useReducer } from "react";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import SavedPage from "./pages/SavedPage";
import NavBar from "./components/NavBar";
import "./App.css";

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      if (state.find(item => item.code === action.product.code)) {
        return state;
      }
      return [...state, action.product];

    case "REMOVE":
      return state.filter(item => item.code !== action.code);

    default:
      return state;
  }
}

function App() {
  const [saved, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <NavBar count={saved.length} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:barcode" element={<DetailPage saved={saved} dispatch={dispatch} />} />
        <Route path="/saved" element={<SavedPage saved={saved} dispatch={dispatch} />} />
      </Routes>
    </>
  );
}

export default App;