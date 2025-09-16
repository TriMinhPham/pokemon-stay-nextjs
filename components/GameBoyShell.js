import React from 'react';

export const GameBoyShell = ({ children, showControls = true }) => {
  return (
    <div className="gameboy-container">
      <div className="gameboy-device">
        {/* Speaker Holes */}
        <div className="gameboy-speaker">
          {Array.from({ length: 42 }, (_, i) => (
            <div key={i} className="speaker-hole" />
          ))}
        </div>

        {/* Power LED */}
        <div className="gameboy-power-led">
          <div className="power-led"></div>
          <div className="power-label">POWER</div>
        </div>

        {/* Nintendo Logo Area */}
        <div className="gameboy-logo">
          <div className="nintendo">Nintendo</div>
          <div className="gameboy-text">GAME BOY</div>
          <div className="red-line"></div>
        </div>

        {/* Screen Area */}
        <div className="gameboy-screen-area">
          <div className="gameboy-screen">
            <div className="gameboy-screen-content">
              {children}
            </div>
          </div>
        </div>

        {/* Screen Labels */}
        <div className="gameboy-screen-labels">
          <span>◉ DOT MATRIX WITH STEREO SOUND ◉</span>
        </div>

        {showControls && (
          <>
            {/* D-Pad */}
            <div className="gameboy-dpad">
              <div className="dpad-base">
                <div className="dpad-cross">
                  <div className="dpad-horizontal"></div>
                  <div className="dpad-vertical"></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="gameboy-action-buttons">
              <div className="action-button-container">
                <button className="action-button b-button">B</button>
                <div className="button-label">B</div>
              </div>
              <div className="action-button-container">
                <button className="action-button a-button">A</button>
                <div className="button-label">A</div>
              </div>
            </div>

            {/* SELECT/START Buttons */}
            <div className="gameboy-select-start">
              <button className="select-start-button">SELECT</button>
              <button className="select-start-button">START</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
