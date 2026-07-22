import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <main className="app-shell">
      <section className="app-heading">
        <div>
          <p>VECTORSHIFT / PIPELINE STUDIO</p>
          <h1>Design a workflow that thinks in steps.</h1>
        </div>
        <span>Draft workspace</span>
      </section>
      <section className="workspace">
        <PipelineToolbar />
        <PipelineUI />
      </section>
      <SubmitButton />
    </main>
  );
}

export default App;
