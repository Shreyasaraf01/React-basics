import React, { useState } from "react";

const UrlShortener = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = async () => {
    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }
    try {
      setError("");
      const res = await fetch(`https://api.shrtco.de/v2/shorten?url=${url}`);
      const data = await res.json();

      if (data.ok) {
        setShortUrl(data.result.full_short_link);
      } else {
        setError("Failed to shorten URL. Try again.");
      }
    } catch (err) {
      setError("Error fetching API");
      console.error(err);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={url}
        placeholder="Enter URL to shorten"
        onChange={(e) => setUrl(e.target.value)}
      />
      <button onClick={handleShorten}>Shorten</button>

      {shortUrl && (
        <p>
          Short URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </p>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default UrlShortener;
