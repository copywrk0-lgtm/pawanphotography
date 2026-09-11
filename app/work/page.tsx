import WorkGrid from "@/components/WorkGrid";

export default function WorkPage() {
  return (
    <main className="page-shell shell">
      <div className="page-intro">
        <p className="section-number">Archive / 2026</p>
        <h1>Selected<br /><i>stories.</i></h1>
        <p>Weddings, pre-weddings, portraits and celebrations — photographed across Delhi and wherever the story takes us.</p>
      </div>
      <WorkGrid />
    </main>
  );
}
