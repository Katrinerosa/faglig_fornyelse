import { ExampleCard } from "../components";

export default function Home() {
  return (
    <main className="container">
      <h1>Velkommen til min læse-app</h1>

      <div
        style={{
          marginTop: "2rem",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1rem",
        }}
      >
        <ExampleCard
          title="Bog 1"
          description="En spændende historie"
        />

        <ExampleCard
            title="Bog 2"
            description="Endnu en god fortælling"
        />
      </div>
    </main>
  );
}
