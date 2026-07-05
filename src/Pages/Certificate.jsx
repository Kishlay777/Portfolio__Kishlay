function Certificate() {
  const certificates = [
    {
      title: "React JS Certificate",
      provider: "Udemy",
      year: "2025",
      description:
        "Learned React fundamentals, components, hooks, and routing.",
    },
    {
      title: "JavaScript Certificate",
      provider: "Coursera",
      year: "2024",
      description:
        "Studied modern JavaScript concepts including ES6 and DOM manipulation.",
    },
    {
      title: "HTML & CSS Certificate",
      provider: "freeCodeCamp",
      year: "2024",
      description:
        "Built responsive websites using HTML and CSS.",
    },
    {
      title: "Git & GitHub Certificate",
      provider: "Udemy",
      year: "2025",
      description:
        "Learned version control, Git commands, and GitHub workflows.",
    },
  ];

  return (
    <div
      style={{
        background: "#050505",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 50px",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "30px",
          }}
        >
          Certificates
        </h1>

        <p
          style={{
            color: "#9ca3af",
            fontSize: "22px",
            lineHeight: "1.8",
            marginBottom: "80px",
            maxWidth: "900px",
          }}
        >
          Certifications and courses that helped me improve my web development
          skills and knowledge.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}
        >
          {certificates.map((certificate, index) => (
            <div
              key={index}
              style={{
                background: "#111111",
                border: "1px solid #222",
                borderRadius: "12px",
                padding: "30px",
              }}
            >
              <h2
                style={{
                  fontSize: "30px",
                  marginBottom: "15px",
                }}
              >
                {certificate.title}
              </h2>

              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "20px",
                  marginBottom: "10px",
                }}
              >
                {certificate.provider}
              </p>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "18px",
                  marginBottom: "20px",
                }}
              >
                {certificate.year}
              </p>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "20px",
                  lineHeight: "1.8",
                }}
              >
                {certificate.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Certificate;