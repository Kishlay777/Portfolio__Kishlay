function About() {
  const languages = ["JavaScript", "TypeScript", "HTML", "CSS"];
  const frameworks = ["React", "Next.js", "Node.js", "Express"];
  const tools = ["Git", "Figma", "Vite", "Tailwind CSS"];

  return (
    <div
      style={{
        background: "#000000",
        minHeight: "100vh",
        color: "#ffffff",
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
            marginBottom: "50px",
          }}
        >
          About
        </h1>

        <p
          style={{
            fontSize: "22px",
            lineHeight: "1.8",
            color: "#ffffff",
            marginBottom: "35px",
            maxWidth: "1000px",
          }}
        >
          I'm a web developer and computer science student who enjoys building
          responsive and user-friendly websites. I like turning ideas into
          real applications and paying attention to the small details that make
          websites look clean and professional.
        </p>

        <p
          style={{
            fontSize: "22px",
            lineHeight: "1.8",
            color: "#ffffff",
            marginBottom: "100px",
            maxWidth: "1000px",
          }}
        >
          Outside of coding, I enjoy learning new technologies, solving coding
          challenges, and working on personal projects to improve my skills.
        </p>

        <p
          style={{
            color: "#ffffff",
            letterSpacing: "2px",
            fontSize: "20px",
            marginBottom: "50px",
          }}
        >
          SKILLS
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "80px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "25px",
              }}
            >
              Languages
            </h2>

            {languages.map((item, index) => (
              <p
                key={index}
                style={{
                  color: "#ffffff",
                  fontSize: "22px",
                  lineHeight: "2",
                }}
              >
                {item}
              </p>
            ))}
          </div>

          <div>
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "25px",
              }}
            >
              Frameworks
            </h2>

            {frameworks.map((item, index) => (
              <p
                key={index}
                style={{
                  color: "#ffffff",
                  fontSize: "22px",
                  lineHeight: "2",
                }}
              >
                {item}
              </p>
            ))}
          </div>

          <div>
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "25px",
              }}
            >
              Tools
            </h2>

            {tools.map((item, index) => (
              <p
                key={index}
                style={{
                  color: "#ffffff",
                  fontSize: "22px",
                  lineHeight: "2",
                }}
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;