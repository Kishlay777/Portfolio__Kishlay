function Home() {
  const services = [
    {
      title: "Frontend Development",
      description:
        "Building fast, accessible React apps with clean, maintainable code.",
    },
    {
      title: "UI Implementation",
      description:
        "Turning designs into pixel-precise, responsive interfaces.",
    },
    {
      title: "API Integration",
      description:
        "Connecting frontends to REST and GraphQL backends reliably.",
    },
  ];

  return (
    <div
      style={{
        background: "#000000",
        minHeight: "100vh",
        color: "#fffdfd",
      }}
    >
      {/* Hero Section */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 40px",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <p
          style={{
            color: "#ffffff",
            letterSpacing: "2px",
            fontSize: "20px",
          }}
        >
          HELLO, MY NAME IS
        </p>

        <h1
          style={{
            fontSize: "90px",
            fontWeight: "700",
            lineHeight: "1",
          }}
        >
          Kishlay.
        </h1>

        <p
          style={{
            maxWidth: "800px",
            color: "#ffffff",
            fontSize: "24px",
            lineHeight: "1.8",
          }}
        >
          I'm a web developer based in India. I build clean, reliable
          interfaces for small teams and personal projects — mostly with React,
          JavaScript, and a lot of care.
        </p>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {/* <Link to="/project">
          <button
            style={{
              background: "#8d8888",
              color: "white",
              border: "none",
              padding: "18px 30px",
              borderRadius: "6px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            View my work
          </button>
          </Link> */}
{/* 
          <button
            style={{
              background: "transparent",
              border: "1px solid #9b9393",
              width: "60px",
              borderRadius: "6px",
              fontSize: "22px",
              cursor: "pointer",
              color: "#ffffff",
            }}
          >
            →
          </button> */}
        </div>
      </section>

      {/* What I Do */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px 40px 100px",
        }}
      >
        <p
          style={{
            color: "#ffffff",
            letterSpacing: "2px",
            fontSize: "20px",
            marginBottom: "50px",
          }}
        >
          WHAT I DO
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
            gap: "60px",
          }}
        >
          {services.map((service, index) => (
            <div key={index}>
              <h2
                style={{
                  fontSize: "35px",
                  marginBottom: "20px",
                }}
              >
                {service.title}
              </h2>

              <p
                style={{
                  color: "#ffffff",
                  fontSize: "20px",
                  lineHeight: "1.7",
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;