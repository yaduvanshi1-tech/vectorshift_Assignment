export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };

    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify(appData)
    );

    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      style={{
        padding: '14px',
        borderRadius: '12px',
        background: '#232336',
        color: 'white',
        cursor: 'grab',
        textAlign: 'center',
        border: '1px solid #34344a',
        fontWeight: '500',
      }}
    >
      {label}
    </div>
  );
};