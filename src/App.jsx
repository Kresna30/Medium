import { BrowserRouter, Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import { Create } from "./views/client-cms/Create";
import { Login } from "./views/client-cms/Login";
import { EditCms } from "./views/client-cms/EditCms";
import { Detail } from "./views/client-public/Detail";
import { Home } from "./views/client-public/Home";
import { UploadImg } from "./views/client-cms/UpdateImg";
import { HomeCms } from "./views/client-cms/HomeCms";
import { HomeCtg } from "./views/client-cms/HomeCtg";
import BaseLayout from "./views/client-cms/baseLayout";
import { AddStaff } from "./views/client-cms/AddStaff";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/detail/:id" element={<Detail />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route element={<BaseLayout />}>
          <Route path="/cms" element={<HomeCms />} />
          <Route path="/listofcategories" element={<HomeCtg />} />
          <Route path="/updateimage/:id" element={<UploadImg />} />
          <Route path="/" element={<HomeCtg />} />
          <Route path="/create" element={<Create />} />
          <Route path="/edit/:id" element={<EditCms />} />
          <Route path="/users/add" element={<AddStaff />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
