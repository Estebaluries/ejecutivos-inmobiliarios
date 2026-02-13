import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "../../public/layouts/PublicLayout";
import Home from "../../public/pages/Home";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
