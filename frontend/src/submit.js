import { useStore } from "./store";

export const SubmitButton = () => {

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {

    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nodes: nodes,
        edges: edges
      })
    });

    const data = await response.json();

    alert(
      `Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`
    );
  };

  return (
    <div style={{display:'flex', justifyContent:'center'}}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};