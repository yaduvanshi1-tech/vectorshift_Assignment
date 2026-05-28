import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';

function App() {
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        background: '#0f0f1a',
        overflow: 'hidden',
      }}
    >
      <PipelineToolbar />

      <div
        style={{
          flexGrow: 1,
        }}
      >
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;