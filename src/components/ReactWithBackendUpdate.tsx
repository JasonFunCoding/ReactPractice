import { useState } from "react";

function ReactWithBackendUpdate() {
  console.log("ReactWithBackendUpdate function ran");
  const [createdProduct, setCreatedProduct] = useState(null);
  const [updatedProduct, setUpdatedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // Step 1: Create new product
  const handleCreate = async () => {
    setLoading(true);

    const payload = {
      name: "Apple MacBook Pro 16",
      data: {
        year: 2019,
        price: 1849.99,
        "CPU model": "Intel Core i9",
        "Hard disk size": "1 TB",
      },
    };

    try {
      const res = await fetch("https://api.restful-api.dev/objects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setCreatedProduct(data); // save newly created product
    } catch (err) {
      console.error("Error creating product:", err);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Update product (needs id from createdProduct)
  const handleUpdate = async () => {
    if (!createdProduct) return;

    setLoading(true);

    const updatedPayload = {
      name: "Apple MacBook Pro 16",
      data: {
        year: 2019,
        price: 2049.99, // updated price
        "CPU model": "Intel Core i9",
        "Hard disk size": "1 TB",
        color: "silver", // new field
      },
    };

    try {
      const res = await fetch(
        `https://api.restful-api.dev/objects/${createdProduct.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedPayload),
        }
      );

      const data = await res.json();
      setUpdatedProduct(data);
    } catch (err) {
      console.error("Error updating product:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>POST ➝ PUT Example</h1>

      <button
        onClick={handleCreate}
        disabled={loading}
        style={{ marginRight: "10px" }}
      >
        {loading ? "Working..." : "Create Product"}
      </button>

      <button onClick={handleUpdate} disabled={!createdProduct || loading}>
        {loading ? "Working..." : "Update Product"}
      </button>

      {createdProduct && (
        <div style={{ marginTop: "20px" }}>
          <h2>Created Product (id: {createdProduct.id})</h2>
          <pre>{JSON.stringify(createdProduct, null, 2)}</pre>
        </div>
      )}

      {updatedProduct && (
        <div style={{ marginTop: "20px" }}>
          <h2>Updated Product</h2>
          <pre>{JSON.stringify(updatedProduct, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default ReactWithBackendUpdate;
