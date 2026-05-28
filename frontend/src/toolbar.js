import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        width: '240px',
        background: '#18181f',
        borderRight: '1px solid #2d2d3a',
        padding: '20px',
        boxSizing: 'border-box',
        overflowY: 'auto',
      }}
    >
      <h2
        style={{
          color: 'white',
          marginBottom: '20px',
        }}
      >
        Pipeline Nodes
      </h2>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='api' label='API' />
        <DraggableNode type='filter' label='Filter' />
        <DraggableNode type='math' label='Math' />
        <DraggableNode type='email' label='Email' />
        <DraggableNode type='delay' label='Delay' />
      </div>
    </div>
  );
};