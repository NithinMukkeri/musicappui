import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ManageUsers from "./pages/ManageUsers";
import MusicManagement from "./pages/MusicManagement";
import SupportTickets from "./pages/SupportTickets";
import ScheduleMonitor from "./pages/ScheduleMonitor";
import { MusicProvider } from "./context/MusicContext";
import "./styles/layout.css";
import "./styles/animations.css";


export default function App() {
return (
<MusicProvider>
<Router>
<div className="layout">
<Sidebar />
<div className="main">
  <Header />

  <Routes>
<Route path="/music" element={<MusicManagement />} />
  </Routes>
</div>



</div>
</Router>
</MusicProvider>
);
}