import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dog, setDog] = useState({
    name: "",
    breed: "",
    age: 0,
    vaccinated: false,
  });

  useEffect(() => {
    if (id) {
      fetch(`/api/dogs/${id}`)
        .then((res) => res.json())
        .then((data) => setDog(data));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDog((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = id ? "PUT" : "POST";
    const url = id ? `/api/dogs/${id}` : "/api/dogs";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dog),
    });
    const data = await res.json();
    navigate(`/editor/${data._id}`);
  };

  const handleDelete = async () => {
    if (!id) return;
    await fetch(`/api/dogs/${id}`, { method: "DELETE" });
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h1>{id ? "Edit Dog" : "Add New Dog"}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br />
          <input
            name="name"
            value={dog.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Breed:</label>
          <br />
          <input name="breed" value={dog.breed} onChange={handleChange} />
        </div>
        <div>
          <label>Age:</label>
          <br />
          <input
            type="number"
            name="age"
            value={dog.age}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Vaccinated:</label>
          <input
            type="checkbox"
            name="vaccinated"
            checked={dog.vaccinated}
            onChange={handleChange}
          />
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>
          Save
        </button>
        {id && (
          <button
            type="button"
            onClick={handleDelete}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        )}
      </form>
    </div>
  );
}
