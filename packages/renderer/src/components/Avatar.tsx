import type { CSSProperties } from 'react';

export const Avatar = () => {
  return (
    <div 
      style={{ 
        width: '150px', 
        height: '150px', 
        borderRadius: '50%', 
        background: '#4f46e5', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        color: 'white', 
        fontSize: '40px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        cursor: 'move',
        // @ts-ignore
        WebkitAppRegion: 'drag',
        userSelect: 'none'
      } as CSSProperties}
    >
      🤖
    </div>
  );
};
