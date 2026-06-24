import { useState } from "react";

function App() {
  const [releases, setReleases] = useState([]);
  const [releaseName, setReleaseName] = useState("");
  const [version, setVersion] = useState("");

  const addRelease = () => {
    if (!releaseName || !version) {
      alert("Please fill all fields");
      return;
    }

    const newRelease = {
      name: releaseName,
      version: version,
      status: "Planned",
    };

    setReleases([...releases, newRelease]);
    setReleaseName("");
    setVersion("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Production App Release Plan</h1>

      <h2>Create Release</h2>

      <input
        type="text"
        placeholder="Release Name"
        value={releaseName}
        onChange={(e) => setReleaseName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Version (e.g. 1.0.0)"
        value={version}
        onChange={(e) => setVersion(e.target.value)}
      />

      <br /><br />

      <button onClick={addRelease}>
        Add Release
      </button>

      <hr />

      <h2>Release List</h2>

      {releases.map((release, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{release.name}</h3>
          <p>Version: {release.version}</p>
          <p>Status: {release.status}</p>
        </div>
      ))}
    </div>
  );
}

export default App;