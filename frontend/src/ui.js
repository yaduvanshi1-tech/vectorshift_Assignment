import { useCallback, useRef } from 'react';

import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useEdgesState,
  useNodesState,
} from 'reactflow';

import graphlib from 'graphlib';

import 'reactflow/dist/style.css';

import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';

import { APINode } from './nodes/apiNode';
import { FilterNode } from './nodes/filterNode';
import { MathNode } from './nodes/mathNode';
import { EmailNode } from './nodes/emailNode';
import { DelayNode } from './nodes/delayNode';

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,

  api: APINode,
  filter: FilterNode,
  math: MathNode,
  email: EmailNode,
  delay: DelayNode,
};

let id = 0;

const getNodeId = () => `node_${id++}`;

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds =
        reactFlowWrapper.current.getBoundingClientRect();

      const data = JSON.parse(
        event.dataTransfer.getData(
          'application/reactflow'
        )
      );

      const type = data.nodeType;

      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNode = {
        id: getNodeId(),
        type,
        position,
        data: {},
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const handleSubmit = () => {

    const graph = new graphlib.Graph();

    nodes.forEach((node) => {
      graph.setNode(node.id);
    });

    edges.forEach((edge) => {
      graph.setEdge(edge.source, edge.target);
    });

    const isDAG =
      graphlib.alg.isAcyclic(graph);

    alert(
      JSON.stringify(
        {
          num_nodes: nodes.length,
          num_edges: edges.length,
          is_dag: isDAG,
        },
        null,
        2
      )
    );
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        ref={reactFlowWrapper}
        style={{
          flexGrow: 1,
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          style={{
            background: '#111827',
          }}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      <div
        style={{
          padding: '16px',
          display: 'flex',
          justifyContent: 'center',
          background: '#18181f',
          borderTop: '1px solid #2d2d3a',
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
    </div>
  );
};