 export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "yellow",
        minHeight: "100vh",
        margin: 0,
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "black", fontSize: "3rem" }}>
        Welcome to portfolio of Shoaib's 
      </h1>

      <p style={{ color: "black", fontSize: "1.2rem" }}>
        Ye ek simple Next.js 15 project ka homepage hai.
      </p>

      <button
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          backgroundColor: "black",
          color: "yellow",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Click Me
      </button>
    </main>
  );
}
