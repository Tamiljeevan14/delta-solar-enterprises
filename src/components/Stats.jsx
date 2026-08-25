import "./Stats.css";

function Stats() {
  const stats = [
    {
      value: "—",
      label: "Projects Completed",
    },
    {
      value: "—",
      label: "Total Capacity Installed",
    },
    {
      value: "—",
      label: "Happy Customers",
    },
    {
      value: "—",
      label: "Years of Experience",
    },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">

        {stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;