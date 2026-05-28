import { useMemo, useState } from 'react';
import BaseNode from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const variables = useMemo(() => {
    const matches = [
      ...currText.matchAll(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g),
    ];

    return matches.map((match) => ({
      id: `${id}-${match[1]}`,
    }));
  }, [currText, id]);

  return (
    <BaseNode
      title="Text Node"
      inputs={variables}
      outputs={[{ id: `${id}-output` }]}
    >
      <textarea
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        rows={Math.max(3, currText.split('\n').length)}
        style={{
          width: '100%',
          minHeight: '90px',
          resize: 'none',
          borderRadius: '10px',
          border: '1px solid #34344a',
          padding: '10px',
          background: '#2a2a40',
          color: 'white',
          fontSize: '14px',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />

      <div
        style={{
          marginTop: '10px',
          fontSize: '12px',
          color: '#9ca3af',
        }}
      >
        Variables: {variables.length}
      </div>
    </BaseNode>
  );
};