import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icon';

interface UploadDropzoneProps {
  onFileSelect: (file: File | null) => void;
}

export const UploadDropzone: React.FC<UploadDropzoneProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setFileName(file.name);
        onFileSelect(file);
      };
      reader.readAsDataURL(file);
    } else {
        alert('Please upload a valid image file (PNG, JPG, etc.).');
    }
  }, [onFileSelect]);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if(files && files.length > 0){
          handleFile(files[0]);
      }
  }, [handleFile]);

  const removeImage = useCallback(() => {
      setImagePreview(null);
      setFileName(null);
      onFileSelect(null);
  }, [onFileSelect]);

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xl font-semibold text-text-primary">Inspiration Image</h3>
      {imagePreview ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative w-full min-h-[20rem] group"
        >
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-2xl absolute inset-0" />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center rounded-2xl p-2 text-center">
              <p className="text-white text-sm font-semibold break-all">{fileName}</p>
              <button onClick={removeImage} className="mt-2 text-sm bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded-md">
                Remove
              </button>
            </div>
        </motion.div>
      ) : (
        <motion.div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput')?.click()}
          className="relative flex flex-col items-center justify-center w-full min-h-[20rem] border-2 border-dashed rounded-2xl cursor-pointer transition-colors duration-300 ease-in-out border-border-color hover:border-slate-500 bg-bg-primary/50"
          animate={{ 
            borderColor: isDragging ? '#818cf8' : '#334155',
            backgroundColor: isDragging ? 'rgba(129, 140, 248, 0.1)' : 'rgba(10, 15, 31, 0.5)',
            scale: isDragging ? 1.02 : 1
          }}
          transition={{ duration: 0.2 }}
        >
          <input type="file" id="fileInput" className="hidden" accept="image/*" onChange={handleInputChange} />
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-text-secondary">
            <Icon name="upload" className="w-10 h-10 mb-3" />
            <p className="mb-2 text-sm"><span className="font-semibold text-text-primary">Click to upload</span> or drag and drop</p>
            <p className="text-xs">PNG, JPG, WEBP (max. 4MB)</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};