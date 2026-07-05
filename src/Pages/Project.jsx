function Project() {
  const projects = [
   
  {
    name: "Portfolio Website",
    description:
      "A personal portfolio website built using React and JavaScript.",
    tech: ["React", "JavaScript", "CSS"],
  },
  {
    name: "Todo App",
    description:
      "A simple task management application with add and delete features.",
    tech: ["React", "State", "CSS"],
  },
  {
    name: "Weather App",
    description:
      "An application that shows weather information using an API.",
    tech: ["React", "API", "JavaScript"],
  },
  {
    name: "Calculator",
    description:
      "A basic calculator that performs simple mathematical operations.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "Expense Tracker",
    description:
      "An application to track income and expenses.",
    tech: ["React", "JavaScript", "CSS"],
  },
  {
    name: "Bus Tracker",
    description:
      "An application to track bus timings and routes.",
    tech: ["React", "API", "CSS"],
  },
];

  return (
    <div
      style={{
        background: "#050505",
        color: "white",
        minHeight: "100vh",
        padding: "60px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "20px",
          }}
        >
          Projects
        </h1>

        <p
          style={{
            color: "#9ca3af",
            fontSize: "22px",
            marginBottom: "60px",
          }}
        >
          A few projects that I built while learning web development.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #333",
                borderRadius: "12px",
                padding: "30px",
                background: "#111111",
              }}
            >
              <h2
                style={{
                  fontSize: "32px",
                  marginBottom: "20px",
                }}
              >
                {project.name}
              </h2>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "20px",
                  lineHeight: "1.7",
                  marginBottom: "25px",
                }}
              >
                {project.description}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      border: "1px solid #444",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      color: "#d1d5db",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Project;