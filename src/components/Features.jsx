const items = [
  { title: "Track any activity", text: "Log runs, walks, rides and hikes in one place, with no setup." },
  { title: "Train with people", text: "Join community challenges and keep each other moving." },
  { title: "Plans that fit you", text: "Pick a pace and a goal. Your plan adjusts as you improve." },
];

export default function Features() {
  return (
    <section className="features" id="about-us">
      <h2>Universal Fitness, A New Era for Everyone</h2>
      <p className="features__lead">
        The traditional barriers and stereotypes that often discouraged people
        from engaging in physical activity are dismantled.
      </p>
      <div className="features__grid">
        {items.map((f) => (
          <article key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
