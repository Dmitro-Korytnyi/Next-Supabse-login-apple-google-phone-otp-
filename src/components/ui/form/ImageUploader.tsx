"use client";
import { useState, useRef } from "react";
import { XCircle } from "lucide-react";

interface ImageUploaderProps {
  id: string;
  label: string;
  error?: string;
  touched?: boolean;
  onChange?: (file: File | null) => void;
  value?: File | null;
}

export default function ImageUploader({
  id,
  label,
  error,
  touched,
  onChange,
  value,
}: ImageUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(value || null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    
    // Only call onChange if it exists and file is not null
    if (onChange && file !== null) {
      onChange(file);
    } else if (onChange && file === null) {
      onChange(null);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering image click
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onChange?.(null);
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleChooseImage = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="text-small text-text-primary font-medium mb-3 block"
      >
        {label}
      </label>
      
      {/* Preview Image with Click Handler */}
      {previewUrl ? (
        <div className="mb-3 relative inline-block">
          <div 
            onClick={handleImageClick}
            className="relative cursor-pointer group"
          >
            <img
              src={previewUrl}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-lg border border-gray-200 hover:opacity-80 transition-opacity duration-200"
            />
            {/* Floating Remove Icon */}
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors duration-200 shadow-md"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Choose Image Button when no image */
        <button
          type="button"
          onClick={handleChooseImage}
          className="mb-3 text-small text-text-primary font-medium hover:text-primary transition-colors duration-200 cursor-pointer"
        >
          Choose Image
        </button>
      )}
      
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        id={id}
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      {error && touched && (
        <div className="text-red-500 text-xs mt-2 font-medium">{error}</div>
      )}
    </div>
  );
}
