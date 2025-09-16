import React from 'react';
import { gbColors } from '../lib/constants';
import TypeBadge from './TypeBadge';

// Game Boy Creature Card
const GameBoyCreatureCard = ({ creature }) => {
  return (
    <div className="space-y-4">
      {/* Name */}
      <div 
        className="text-center font-mono text-lg font-bold border-b-2 pb-2"
        style={{ 
          color: gbColors.darkest,
          borderColor: gbColors.dark 
        }}
      >
        {creature.name}
      </div>
      
      {/* Types */}
      <div className="flex justify-center space-x-2">
        {creature.typing.map(type => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
        <div>
          <div style={{ color: gbColors.dark }}>SIZE:</div>
          <div style={{ color: gbColors.darkest }}>{creature.size}</div>
        </div>
        <div>
          <div style={{ color: gbColors.dark }}>TYPE:</div>
          <div style={{ color: gbColors.darkest }}>{creature.temperament}</div>
        </div>
      </div>
      
      {/* Fun Fact Box */}
      <div 
        className="border-2 p-3"
        style={{ 
          borderColor: gbColors.dark,
          backgroundColor: gbColors.light 
        }}
      >
        <div 
          className="text-xs font-mono text-center"
          style={{ color: gbColors.darkest }}
        >
          {creature.fun_fact}
        </div>
      </div>
    </div>
  );
};

export default GameBoyCreatureCard;
