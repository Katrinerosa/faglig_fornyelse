export interface ExampleCardProps {
  title: string;
  description: string;
}

export function ExampleCard({ title, description }: ExampleCardProps) {
  return (
    <section
      style={{
        border: "1px solid rgba(15, 23, 42, 0.12)",
        borderRadius: "1rem",
        padding: "1.5rem",
        background: "white",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "1.25rem" }}>{title}</h2>
      <p style={{ marginTop: "0.75rem", lineHeight: 1.7 }}>{description}</p>
    </section>
  );
}
