import { useState } from "react";

export default function AppAysncFunction() {
  const [text, setText] = useState("");
  const [data, setData] = useState("");

  async function getDataAsync() {
    // Simulate async server call with setTimeout
    return new Promise((resolve) => {
      setTimeout(() => resolve("Server Data (Async)"), 3000);
    });
  }

  async function handleClick() {
    const result = await getDataAsync(); // Doesn't block UI
    setData(result);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>✅ Async Example</h2>
      <input
        type="text"
        placeholder="Try typing here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClick}>Fetch Async</button>
      <p>{data}</p>
    </div>
  );
}
