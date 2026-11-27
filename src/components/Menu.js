import React from "react";
import "../styles/menu.css"

function Menu() {

    const categories = [
        "Coding",
        "Development",
        "Business",
        "Finance & Accounting",
        "IT & Software",
        "Office Productivity",
        "Design",
        "Marketing",
        "Music"
    ];

  return (
    <div className="menu">
        {categories.map((item, index) => (
            <span className="menu-item" key={index}>
                {item}
            </span>
        ))}
    </div>
);
}

export default Menu;