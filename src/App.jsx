import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Client/Home";
import About from "./Client/About";
import Blog from "./Client/Blog";
import Add from "./Client/Add";
import Tour from "./Client/Tour";
import Hotels from "./Client/Hotels";
import Contact from "./Client/Contact";
import AdminMaster from "./Admin/AdminMaster";
import Dashboard from "./Admin/Dashboard";
import Create from "./Admin/Create";
import Manage from "./Admin/Manage";
import ManageUser from "./Admin/ManageUser";
import ManageBooking from "./Admin/ManageBooking";
import ManageIssues from "./Admin/ManageIssues";
import ManageEnquiries from "./Admin/ManageEnquiries";
import SignInpage from "./Client/SignInpage";
import Loginpage from "./Client/Loginpage";
import AdminLoginpage from "./Admin/AdminLoginpage";
import RequireAdminAuth from "./Admin/AdminAuth";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* client */}
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/About" element={<About></About>}></Route>
          <Route path="/Blog" element={<Blog></Blog>}></Route>
          <Route path="/Add" element={<Add></Add>}></Route>
          <Route path="/Tour" element={<Tour></Tour>}></Route>
          <Route path="/Hotels" element={<Hotels></Hotels>}></Route>
          <Route path="/Contact" element={<Contact></Contact>}></Route>
          <Route path="/login" element={<Loginpage></Loginpage>}></Route>
          <Route path="/SignUp" element={<SignInpage></SignInpage>}></Route>
          <Route
            path="/AdminLogin"
            element={<AdminLoginpage></AdminLoginpage>}
          ></Route>
          {/* Admin */}
          <Route path="/admin" element={<RequireAdminAuth></RequireAdminAuth>}>
            <Route element={<AdminMaster></AdminMaster>}>
              <Route path="Dashboard" element={<Dashboard></Dashboard>}></Route>
              <Route path="Create" element={<Create></Create>}></Route>
              <Route path="Manage" element={<Manage></Manage>}></Route>
              <Route
                path="Manageusers"
                element={<ManageUser></ManageUser>}
              ></Route>
              <Route
                path="Managebooking"
                element={<ManageBooking></ManageBooking>}
              ></Route>
              <Route
                path="Manageissues"
                element={<ManageIssues></ManageIssues>}
              ></Route>
              <Route
                path="Manageenquiries"
                element={<ManageEnquiries></ManageEnquiries>}
              ></Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
