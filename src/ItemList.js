// ItemList.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ItemList() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://192.168.50.49:3005/items")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
        else if (data.status === "ok" && data.data)
          setItems(Object.values(data.data));
      });2
  }, []);

  return (
    <div className="container mt-4">
      <h1>Termékek</h1>
      <ul className="list-group">
        {items.map((item) => (
          <li
            key={item.id}
            className="list-group-item list-group-item-action"
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/itemdetails/${item.id}`)}
          >
            {item.name} - {item.price} Ft
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
