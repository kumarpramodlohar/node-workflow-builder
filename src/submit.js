import { useState } from "react";
import { useStore } from "./store";

const PIPELINE_ENDPOINT = "http://localhost:8000/pipelines/parse";

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitPipeline = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch(PIPELINE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error("The pipeline could not be parsed.");

      const result = await response.json();
      window.alert(
        `Pipeline submitted successfully!\n\n${result.num_nodes} node${result.num_nodes === 1 ? "" : "s"} · ${result.num_edges} edge${result.num_edges === 1 ? "" : "s"}\nValid DAG: ${result.is_dag ? "Yes" : "No"}`,
      );
    } catch (error) {
      window.alert(`Unable to submit the pipeline. ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="submit-bar">
      <div>
        <strong>{nodes.length} nodes</strong>
        <span>{edges.length} connections</span>
      </div>
      <button type="button" onClick={submitPipeline} disabled={isSubmitting}>
        {isSubmitting ? "Validating…" : "Submit pipeline"}
        <span aria-hidden="true">→</span>
      </button>
    </footer>
  );
};
