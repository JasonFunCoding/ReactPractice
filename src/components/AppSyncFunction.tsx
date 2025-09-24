import { useState } from "react";

export default function AppSyncFunction() {
  console.log("AppSyncFunction function ran");
  const [text, setText] = useState("");
  const [data, setData] = useState("");

  function getDataSync() {
    // Simulate a slow server call (3s busy loop!)
    const start = Date.now();
    while (Date.now() - start < 3000) {
      // Blocking loop
    }
    return "Server Data (Sync)";
  }

  function handleClick() {
    const result = getDataSync(); // Freezes UI for 3s
    setData(result);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>❌ Sync Example</h2>
      <input
        type="text"
        placeholder="Try typing here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClick}>Fetch Sync</button>
      <p>{data}</p>
    </div>
  );
}
