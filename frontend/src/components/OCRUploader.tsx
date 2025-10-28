import React, { useState } from "react";
import type { ChangeEvent } from "react";
const OCRUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [ocrResult, setOcrResult] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setError("");
    setOcrResult("");
    setSearchTerm("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setError("");
    setOcrResult("");

    try {
      const response = await fetch("http://localhost:8000/ocr/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong");
      }

      setOcrResult(data.result);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const highlightMatches = (text: string, keyword: string) => {
    if (!keyword) return text;

    const regex = new RegExp(`(${keyword})`, "gi");

    return text.split(regex).map((part, index) =>
      part.toLowerCase() === keyword.toLowerCase() ? (
        <mark
          key={index}
          style={{ backgroundColor: "#ffe58f", padding: "0 2px" }}
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
      <h2>Upload a PDF to extract text</h2>
      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        style={{ marginBottom: "1rem" }}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Analyzing..." : "Upload and Analyze"}
      </button>

      {error && <p style={{ color: "red", marginTop: "1ren" }}>{error}</p>}

      {ocrResult && (
        <>
          <input
            type="text"
            placeholder="Search in text..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              marginTop: "2rem",
              marginBottom: "1rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
          <div
            style={{
              whiteSpace: "pre-wrap",
              background: "#f9f9f9",
              marginTop: "2rem",
              padding: "1rem",
              borderRadius: "6px",
              height: "400px",
              overflowY: "auto",
              color: "#000000",
              border: "1px solid #ccc",
              lineHeight: "1.6",
            }}
          >
            {highlightMatches(ocrResult, searchTerm)}
          </div>
        </>
      )}
    </div>
  );
};

export default OCRUploader;
