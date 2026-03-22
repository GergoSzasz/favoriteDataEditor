import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [dogs, setDogs] = useState([]);

  useEffect(() => {
    fetch("/api/dogs")
      .then((res) => res.json())
      .then((data) => setDogs(data));
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <h1>Dogs List</h1>
      <ul>
        {dogs.map((dog) => (
          <li key={dog._id}>
            {dog.name} ({dog.breed}) <Link to={`/editor/${dog._id}`}>Edit</Link>
          </li>
        ))}
      </ul>
      <Link to="/editor">Add New Dog</Link>
    </div>
  );
}
