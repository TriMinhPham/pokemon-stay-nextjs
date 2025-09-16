import React from 'react';

export const GameBoyCreatureCard = ({ creature }) => {
  if (!creature) return null;

  return (
    <div className="space-y-3">
      <div className="text-center">
        <div className="font-mono text-sm font-bold" style={{ color: '#0f380f' }}>
          {creature.name?.toUpperCase() || 'MYSTERY POKEMON'}
        </div>
      </div>
      
      <div className="border-2 p-3" style={{ 
        borderColor: '#306230',
        backgroundColor: '#8bac0f' 
      }}>
        {/* Type */}
        {creature.type && (
          <div className="mb-2">
            <span className="font-mono text-xs" style={{ color: '#0f380f' }}>
              TYPE: {creature.type.toUpperCase()}
            </span>
          </div>
        )}
        
        {/* Stats */}
        {creature.stats && (
          <div className="space-y-1">
            <div className="font-mono text-xs" style={{ color: '#306230' }}>
              STATS:
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono" style={{ color: '#0f380f' }}>
              <div>HP: {creature.stats.hp || '???'}</div>
              <div>ATK: {creature.stats.attack || '???'}</div>
              <div>DEF: {creature.stats.defense || '???'}</div>
              <div>SPD: {creature.stats.speed || '???'}</div>
            </div>
          </div>
        )}
        
        {/* Height/Weight */}
        {(creature.height || creature.weight) && (
          <div className="mt-2 space-y-1">
            {creature.height && (
              <div className="font-mono text-xs" style={{ color: '#0f380f' }}>
                HEIGHT: {creature.height}
              </div>
            )}
            {creature.weight && (
              <div className="font-mono text-xs" style={{ color: '#0f380f' }}>
                WEIGHT: {creature.weight}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
