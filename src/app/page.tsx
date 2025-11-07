import { Industry, Project, ProjectTab, mockIndustries } from "../utils";

export default function HomePage() {
  return (
    <main style={{ padding: "20px" }}>
      <h1 style={{ color: "var(--secondary-color)" }}>投资标的全流程管理工具</h1>

      {mockIndustries.map((industry) => (
        <section key={industry.id} style={{ marginBottom: "40px" }}>
          <h2 style={{ color: "var(--secondary-color)" }}>{industry.name}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {industry.projects.map((project) => (
              <div key={project.id} style={{ border: "1px solid var(--secondary-color)", padding: "15px", borderRadius: "8px" }}>
                <h3 style={{ color: "var(--secondary-color)" }}>{project.name}</h3>
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  {project.tabs.map((tab) => (
                    <a
                      key={tab.id}
                      href={`/${industry.id}/${project.id}/${tab.id}`}
                      style={{
                        padding: "8px 15px",
                        backgroundColor: "var(--secondary-color)",
                        color: "var(--primary-color)",
                        textDecoration: "none",
                        borderRadius: "5px",
                      }}
                    >
                      {tab.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)" }}>可视化分析</h2>
        <p>
          点击 <a href="/visualizations" style={{ color: "var(--secondary-color)" }}>这里</a> 查看数据可视化分析。
        </p>
      </section>
    </main>
  );
}
