function Details() {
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
          maxWidth: "1000px",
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
          Contact
        </h1>

        <p
          style={{
            color: "#9ca3af",
            fontSize: "22px",
            lineHeight: "1.8",
            maxWidth: "800px",
            marginBottom: "70px",
          }}
        >
          Have a project in mind, or just want to say hi? Send me a message and
          I'll get back to you as soon as possible.
        </p>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "35px",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "12px",
                fontSize: "20px",
              }}
            >
              Name
            </label>

            <input
              type="text"
              placeholder="Your name"
              style={{
                width: "100%",
                padding: "18px",
                background: "#111111",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "white",
                fontSize: "18px",
                outline: "none",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "12px",
                fontSize: "20px",
              }}
            >
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              style={{
                width: "100%",
                padding: "18px",
                background: "#111111",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "white",
                fontSize: "18px",
                outline: "none",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "12px",
                fontSize: "20px",
              }}
            >
              Message
            </label>

            <textarea
              rows="7"
              placeholder="Tell me a bit about your project or question..."
              style={{
                width: "100%",
                padding: "18px",
                background: "#111111",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "white",
                fontSize: "18px",
                resize: "none",
                outline: "none",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "220px",
              padding: "18px",
              background: "white",
              color: "#050505",
              border: "none",
              borderRadius: "8px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Details;