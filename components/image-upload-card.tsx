'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@heroui/button';
import { Card, CardBody } from '@heroui/card';
import { HiOutlineCloudUpload, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import { Spinner } from '@heroui/spinner';

interface ImageUploadCardProps {
  label: string;
  value: string | null;
  onUpload: (file: File) => Promise<void>;
  onRemove: () => void;
  isUploading?: boolean;
  accept?: Record<string, string[]>;
  maxSize?: number;
  description?: string;
}

export default function ImageUploadCard({
  label,
  value,
  onUpload,
  onRemove,
  isUploading = false,
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'] },
  maxSize = 5 * 1024 * 1024,
  description = 'PNG, JPG, WEBP up to 5MB',
}: ImageUploadCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        await onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
    disabled: isUploading,
  });

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-default-700 block">{label}</label>
      
      {!value ? (
        <div
          {...getRootProps()}
          className={`
            relative border-2 border-dashed rounded-2xl p-10
            transition-all duration-300 cursor-pointer
            ${isDragActive 
              ? 'border-primary bg-primary/10 scale-[1.02] shadow-lg shadow-primary/20' 
              : 'border-default-300 hover:border-primary/60 hover:bg-default-50/50 hover:shadow-md'
            }
            ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            {isUploading ? (
              <>
                <Spinner size="lg" color="primary" />
                <p className="text-sm font-medium text-default-600">Uploading image...</p>
              </>
            ) : (
              <>
                <div className={`
                  p-5 rounded-full transition-all duration-300
                  ${isDragActive 
                    ? 'bg-primary/20 scale-110' 
                    : 'bg-primary/10 hover:bg-primary/15'
                  }
                `}>
                  <HiOutlineCloudUpload className={`
                    w-10 h-10 text-primary transition-transform duration-300
                    ${isDragActive ? 'scale-110' : ''}
                  `} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-default-800 mb-1">
                    {isDragActive ? 'Drop the image here' : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-default-500">{description}</p>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <Card
          className="overflow-hidden border-2 border-default-200 transition-all duration-200 hover:shadow-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <CardBody className="p-0 relative">
            <div className="aspect-video bg-gradient-to-br from-default-50 to-default-100 flex items-center justify-center overflow-hidden">
              <img
                src={value}
                alt={label}
                className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>
            
            <div className={`
              absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent
              flex items-end justify-center gap-3 p-4
              transition-opacity duration-300
              ${isHovered ? 'opacity-100' : 'opacity-0'}
            `}>
              <Button
                isIconOnly
                variant="solid"
                className="bg-white/95 hover:bg-white text-default-700 shadow-lg backdrop-blur-sm"
                onPress={() => window.open(value, '_blank')}
                size="sm"
              >
                <HiOutlineEye className="w-5 h-5" />
              </Button>
              <Button
                isIconOnly
                color="danger"
                variant="solid"
                className="shadow-lg"
                onPress={onRemove}
                size="sm"
              >
                <HiOutlineTrash className="w-5 h-5" />
              </Button>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
