import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Registration from "./Components/Registration";
import Header from "./Components/Header";
import PatientsTable from "./Components/PatientsTable";
// import "./App.css";
import "bootstrap/dist/css/bootstrap.css";
import Doctor from "./Components/Doctor";
import Nurse from "./Components/Nurse";
import Servicebtn from "./Components/Servicebtn";
import Opdprint from "./Components/Opdprint";
import Doctorpre from "./Components/Doctorpreception";
import ServiceAlldata from "./Components/ServiceAlldata";
import Preceptionbill from "./Components/Preceptionbill";
import BedManagementSingleFile from "./Components/BedManagementSingleFile";
import AddWard from "./Components/AddWard";
import AddFloor from "./Components/AddFloor";
import AddRoom from "./Components/AddRoom";
import AddBed from "./Components/AddBed";
import DoctorNotes from "./Components/DoctorNotes";
import NurseNotes from "./Components/NurseNotes";
import ManageBed from "./Components/ManageBed";
import AddDepartment from "./Components/AddDoctor,Department,Nurse/AddDepartment";
import AddDoctor from "./Components/AddDoctor,Department,Nurse/AddDoctor";
import AddNurse from "./Components/AddDoctor,Department,Nurse/AddNurse";
import RegistrationAuth from "./Pages/Register";
import Login from "./Pages/Login";
import ChatUI from "./Components/ChatUI";
import loader from "./Components/loader";
import ProtectedRoute from "./Pages/ProtectedRoute";

export default function App() {
  const [isOpen, setIsOpen] = useState(false); // only one state

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <Router>
      {/* Header will have button to toggle sidebar */}
      <Header toggleSidebar={toggleSidebar} />

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

      {/* Main content */}
      <div
        className={`p-4 transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-0"
        }`}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/Register" />} />
          <Route path="/Register" element={<RegistrationAuth />} />
          <Route path="/login" element={<Login />} />

          {/* <Route path="/registration" element={<Registration />} />
          <Route path="/allpatient" element={<PatientsTable />} />
          <Route path="/doctor/:UHID" element={<Doctor />} />
          <Route path="/nurse" element={<Nurse />} />
          <Route path="*" element={<Servicebtn />} />
          <Route path="/opd/:UHID" element={<Opdprint />} />
          <Route path="/doctorpre/:UHID/:TpaId?" element={<Doctorpre />} />
          <Route path="/ServiceAlldata" element={<ServiceAlldata />} />
          <Route path="/Preceptionbill/:UHID" element={<Preceptionbill />} />
          {/* <Route path="/BedManagementSingleFile/:UHID" element={<BedManagementSingleFile/>} /> */}

          {/* <Route
            path="/BedManagementSingleFile/*"
            element={<BedManagementSingleFile />}
          />
          <Route path="/ManageBed/*" element={<ManageBed />} />
          <Route path="/ManageBed/AddWard" element={<AddWard />} />
          <Route path="/ManageBed/Addfloor" element={<AddFloor />} />
          <Route path="/ManageBed/Addroom" element={<AddRoom />} />
          <Route path="/ManageBed/Addbed" element={<AddBed />} />
          <Route path="/DoctorNotes" element={<DoctorNotes />} />
          <Route path="/NurseNotes" element={<NurseNotes />} />
          <Route path="/AddDepartment" element={<AddDepartment />} />
          <Route path="/AddDoctor" element={<AddDoctor />} />
          <Route path="/AddNurse" element={<AddNurse />} />
          <Route path="/Chat" element={<ChatUI />}> 
            {" "}
          </Route>  */}

          <Route
            path="/registration"
            element={
              <ProtectedRoute>
                <Registration />
              </ProtectedRoute>
            }
          />

          <Route
            path="/allpatient"
            element={
              <ProtectedRoute>
                <PatientsTable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/doctor/:UHID"
            element={
              <ProtectedRoute>
                <Doctor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/nurse"
            element={
              <ProtectedRoute>
                <Nurse />
              </ProtectedRoute>
            }
          />

          <Route
            path="/opd/:UHID"
            element={
              <ProtectedRoute>
                <Opdprint />
              </ProtectedRoute>
            }
          />

          <Route
            path="/doctorpre/:UHID/:TpaId?"
            element={
              <ProtectedRoute>
                <Doctorpre />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ServiceAlldata"
            element={
              <ProtectedRoute>
                <ServiceAlldata />
              </ProtectedRoute>
            }
          />

          <Route
            path="/Preceptionbill/:UHID"
            element={
              <ProtectedRoute>
                <Preceptionbill />
              </ProtectedRoute>
            }
          />

          <Route
            path="/BedManagementSingleFile/*"
            element={
              <ProtectedRoute>
                <BedManagementSingleFile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ManageBed/*"
            element={
              <ProtectedRoute>
                <ManageBed />
              </ProtectedRoute>
            }
          />

          <Route
            path="/DoctorNotes"
            element={
              <ProtectedRoute>
                <DoctorNotes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/NurseNotes"
            element={
              <ProtectedRoute>
                <NurseNotes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/AddDepartment"
            element={
              <ProtectedRoute>
                <AddDepartment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/AddDoctor"
            element={
              <ProtectedRoute>
                <AddDoctor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/AddNurse"
            element={
              <ProtectedRoute>
                <AddNurse />
              </ProtectedRoute>
            }
          />

          <Route
            path="/Chat"
            element={
              <ProtectedRoute>
                <ChatUI />
              </ProtectedRoute>
            }
          />

          {/* <Route path="*" element={<Servicebtn />} /> */}

          {/* Add more routes here */}
        </Routes>
      </div>
    </Router>
  );
}
