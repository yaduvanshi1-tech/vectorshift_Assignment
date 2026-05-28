import graphlib from 'graphlib';

export const SubmitButton = ({
  nodes = [],
  edges = [],
}) => {

  const handleSubmit = () => {

    const graph = new graphlib.Graph();

    // Safe node handling
    nodes.forEach((node) => {
      graph.setNode(node.id);
    });

    // Safe edge handling
    edges.forEach((edge) => {
      graph.setEdge(edge.source, edge.target);
    });

    // DAG check
    const isDAG =
      graphlib.alg.isAcyclic(graph);

    // Result
    const result = {
      num_nodes: nodes.length,
      num_edges: edges.length,
      is_dag: isDAG,
    };

    alert(
      JSON.stringify(result, null, 2)
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      }}
    >
      <button
        onClick={handleSubmit}
        style={{
          background:
            'linear-gradient(135deg, #8b5cf6, #06b6d4)',
          color: 'white',
          border: 'none',
          padding: '14px 28px',
          borderRadius: '12px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};