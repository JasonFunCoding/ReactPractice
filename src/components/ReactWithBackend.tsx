import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]); // store API data
  const [loading, setLoading] = useState(true); // show loading state
  const [error, setError] = useState(null); // store error if fetch fails

  useEffect(() => {
    fetch("https://api.restful-api.dev/objects")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📱 Product List</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li
            key={p.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h2>{p.name}</h2>
            {/* Show nested data if exists */}
            {p.data ? (
              <ul>
                {Object.entries(p.data).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value.toString()}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No extra data available</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
