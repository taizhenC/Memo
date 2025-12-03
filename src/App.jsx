import { BrowserRouter, Route, Routes } from "react-router-dom";
import Add from "./features/add/Add";
import AppLayout from "./ui/AppLayout";
import Search from "./features/search/Search";
import { Toaster } from "react-hot-toast";
import Home from "./features/home/Home";
import Edit from "./features/edit/Edit";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Add />} />
          <Route path="/search" element={<Search />} />
        </Route>
        <Route path="/memo/:memoId" element={<Edit />} />
      </Routes>
      <Toaster
        toastOptions={{
          className: "",
          style: {
            border: "1px solid #713200",
            padding: "16px",
            color: "#713200",
          },
        }}
      />
    </BrowserRouter>
  );
}
export default App;
