import "./App.css";
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Componets/HomePage";
import Auth from "./Componets/Auth/Auth";
import CourseTabs from "./Componets/Courses/CourseTabs";
import Courses from "./Componets/Courses/Courses";
import Quill from "./Componets/Courses/Quill";
import Forum from "./Componets/Courses/Forum";
import NotFound from "./Componets/Nopage/NotFound";
import Modulator from "./Componets/ModulateCourse/Modulator";
import ModulateCourses from "./Componets/ModulateCourse/ModulatorCourses";
import MyCourses from "./Componets/MyCourses/MyCourses";
import UserProfile from "./Componets/Profile/UserProfile";
import PublicProfile from "./Componets/Profile/PublicProfile";
import MainChat from "./Componets/Chats/MainChat";
import FloatingChat from "./Componets/Chats/FloatingChat";

function App() {
  const [selectedDocs, setselectedDocs] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Auth" element={<Auth />} />
        <Route path="/Courses" element={<Courses />} />

        <Route
          path="/coursedocs"
          element={
            <CourseTabs
              selectedDocs={selectedDocs}
              setselectedDocs={setselectedDocs}
            />
          }
        />

        <Route path="/editor" element={<Quill />} />
        <Route path="/forum" element={<Forum />} />
        <Route path="/MyCourses" element={<MyCourses />} />
        <Route path="/Modulator" element={<Modulator />} />
        <Route path="/modulatecourses" element={<ModulateCourses />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/publicprofile" element={<PublicProfile />} />
        <Route path="/Chats" element={<MainChat />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>

      {/* 🔥 Global Floating Chat */}
      <FloatingChat />
    </BrowserRouter>
  );
}

export default App;
