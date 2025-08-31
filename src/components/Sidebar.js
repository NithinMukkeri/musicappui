import React from "react";
import { NavLink } from "react-router-dom";
import { FaShieldAlt } from "react-icons/fa";
import { FaCloudUploadAlt } from "react-icons/fa"; // Daily Uploads
import { FaRobot } from "react-icons/fa";          // AI Usage & Engagement
import { FaCamera } from "react-icons/fa";         // Manage Photographers
import { FaChartBar } from "react-icons/fa";       // Content Monitor KPI's
import { FaTachometerAlt, FaUsers, FaMusic, FaTicketAlt, FaCalendarAlt } from "react-icons/fa";
import "../styles/sidebar.css";


export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">
        <FaShieldAlt className="logo-icon" /> Admin Panel
      </h2>

      <nav>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaTachometerAlt /> Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaUsers /> Manage Users
        </NavLink>

        <NavLink
          to="/photographers"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaCamera /> Manage Photographers
        </NavLink>

        <NavLink
          to="/kpi"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaChartBar /> Content Monitor KPI's
        </NavLink>

        <NavLink
          to="/uploads"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaCloudUploadAlt /> Daily Uploads
        </NavLink>

        <NavLink
          to="/ai-usage"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaRobot /> AI Usage & Engagement
        </NavLink>

        <NavLink
          to="/music"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaMusic /> Music Management
        </NavLink>

        <NavLink
          to="/schedule"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaCalendarAlt /> Schedule Monitor
        </NavLink>

        <NavLink
          to="/support"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FaTicketAlt /> Support Tickets
        </NavLink>
      </nav>
    </aside>
  );
}