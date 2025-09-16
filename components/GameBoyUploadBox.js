import React, { useState, useCallback, useRef } from 'react';
import { gbColors } from '../lib/constants';
import PixelButton from './PixelButton';

// Upload Box Component
const GameBoyUploadBox = ({ onFileSelect, selectedFile }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="text-center space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      
      {selectedFile ? (
        <div className="space-y-3">
          <div 
            className="border-2 border-dashed p-4 mx-auto max-w-48"
            style={{ 
              borderColor: gbColors.dark,
              backgroundColor: gbColors.light 
            }}
          >
            <div 
              className="text-center text-xs font-mono"
              style={{ color: gbColors.darkest }}
            >
              IMAGE LOADED
            </div>
            <div 
              className="text-center text-xs font-mono mt-1"
              style={{ color: gbColors.dark }}
            >
              {selectedFile.name.slice(0, 20)}...
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div 
            className={`border-2 border-dashed p-8 transition-colors ${
              isDragging ? 'border-gray-900' : 'border-gray-700'
            }`}
            style={{ backgroundColor: isDragging ? gbColors.light : 'transparent' }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div 
              className="text-center font-mono text-xs"
              style={{ color: gbColors.darkest }}
            >
              ▲ DRAG IMAGE HERE ▲
            </div>
          </div>
          
          <div className="flex justify-center space-x-3">
            <PixelButton onClick={() => fileInputRef.current?.click()}>
              SELECT
            </PixelButton>
            <PixelButton 
              onClick={() => alert('CAMERA NOT AVAILABLE')}
              variant="secondary"
            >
              CAMERA
            </PixelButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoyUploadBox;
