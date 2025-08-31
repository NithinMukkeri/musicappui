import React from "react";
import { FaSearch, FaCog, FaBell } from "react-icons/fa";
import "../styles/header.css";


export default function Header() {
return (
<header className="header">
    <div className="red">
        <h1>Music Management</h1>
    </div>
<div className="search-box">
<FaSearch />
<input type="text" placeholder="Search..." />
</div>
<div className="header-icons">
    <FaCog className="icon" /><span className="profile">Settings</span>
</div>
<div className="header-icons">

<div className="notification">
<FaBell />
<span className="badge">3</span>
</div>
<div className="profile">user name</div>
</div>
</header>
);
}

