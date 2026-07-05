function Education() {
  const education = [
    {
      degree: "Bachelor of Technology B.Tech",
      college: "XYZ College ",
      year: "2024 - 2028",
      description:
        "Studying programming, web development, databases, and software engineering.",
    },
    {
      degree: "Higher Secondary Education",
      college: "ABC Higher Secondary School",
      year: "2023 - 2024",
      description:
        "Completed higher secondary education with a focus on computer science and mathematics.",
    },
    {
      degree: "Secondary Education",
      college: "ABC High School",
      year: "2020 - 2021",
      description:
        "Built a strong foundation in academics and developed an interest in technology.",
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
          Education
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
          My educational journey and the experiences that helped me develop my
          technical and problem-solving skills.
        </p>

        <div
          style={{
            display: "grid",
            gap: "35px",
          }}
        >
          {education.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #222",
                borderRadius: "12px",
                padding: "35px",
                background: "#111111",
              }}
            >
              <h2
                style={{
                  fontSize: "32px",
                  marginBottom: "15px",
                }}
              >
                {item.degree}
              </h2>

              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "20px",
                  marginBottom: "10px",
                }}
              >
                {item.college}
              </p>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "18px",
                  marginBottom: "20px",
                }}
              >
                {item.year}
              </p>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "20px",
                  lineHeight: "1.8",
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Education;