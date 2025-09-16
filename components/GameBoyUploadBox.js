import React, { useState, useCallback, useRef } from 'react';

export const GameBoyUploadBox = ({ onFileSelect, selectedFile }) => {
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
              borderColor: '#306230',
              backgroundColor: '#8bac0f' 
            }}
          >
            <div className="text-center text-xs font-mono" style={{ color: '#0f380f' }}>
              IMAGE LOADED
            </div>
            <div className="text-center text-xs font-mono mt-1" style={{ color: '#306230' }}>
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
            style={{ backgroundColor: isDragging ? '#8bac0f' : 'transparent' }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div className="text-center font-mono text-xs" style={{ color: '#0f380f' }}>
              ▲ DRAG IMAGE HERE ▲
            </div>
          </div>
          
          <div className="flex justify-center space-x-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 border-2 font-mono text-xs font-bold bg-gray-800 text-green-400 border-green-400"
            >
              SELECT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
