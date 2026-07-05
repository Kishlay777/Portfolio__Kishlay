function SkillList() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind"];

  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px",
      }}
    >
      <h1 style={{ color: "#38bdf8" }}>My Skills</h1>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-800"
            style={{
              padding: "20px",
              borderRadius: "10px",
              width: "120px",
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillList;