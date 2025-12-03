// ItemDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch("http://192.168.50.49:3005/items")
      .then((res) => res.json())
      .then((data) => {
        let itemsArray = [];
        if (Array.isArray(data)) itemsArray = data;
        else if (data.status === "ok" && data.data)
          itemsArray = Object.values(data.data);

        const found = itemsArray.find((i) => i.id === id);
        setItem(found);
      });
  }, [id]);

  if (!item) return <p>Betöltés...</p>;

  return (
    <div className="container mt-4">
      <h2>{item.name}</h2>
      <p>Ár: {item.price} Ft</p>
      <Link to="/" className="btn btn-primary">
        Vissza a listához
      </Link>
    </div>
  );
}

export default ItemDetails;
