import WorkGrid from "@/components/WorkGrid";

export default function WorkPage() {
  return (
    <main className="page-shell shell">
      <div className="page-intro">
        <p className="section-number">Archive / Selected work</p>
        <h1>Selected<br /><i>stories.</i></h1>
        <p>Weddings, pre-weddings, portraits and celebrations — photographed across Delhi and available for stories across India.</p>
      </div>
      <WorkGrid />
    </main>
  );
}
