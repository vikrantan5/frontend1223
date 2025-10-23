import { useState, useRef } from "react";
import { Upload, X, File, Image as ImageIcon, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  minFiles?: number;
  onFilesChange: (files: File[]) => void;
  label?: string;
  helpText?: string;
  required?: boolean;
  className?: string;
  previewType?: "image" | "file" | "video";
}

export const FileUpload = ({
  accept = "*",
  multiple = false,
  maxFiles,
  minFiles,
  onFilesChange,
  label,
  helpText,
  required = false,
  className,
  previewType = "file"
}: FileUploadProps) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFiles = (files: File[]): boolean => {
    setError("");

    if (minFiles && files.length < minFiles) {
      setError(`Please select at least ${minFiles} file${minFiles > 1 ? 's' : ''}`);
      return false;
    }

    if (maxFiles && files.length > maxFiles) {
      setError(`Please select no more than ${maxFiles} file${maxFiles > 1 ? 's' : ''}`);
      return false;
    }

    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (!validateFiles(files)) {
      return;
    }

    setSelectedFiles(files);
    onFilesChange(files);

    // Generate previews for images
    if (previewType === "image" || previewType === "video") {
      const newPreviews: string[] = [];
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result as string);
          if (newPreviews.length === files.length) {
            setPreviews(newPreviews);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);

    setSelectedFiles(newFiles);
    setPreviews(newPreviews);
    onFilesChange(newFiles);

    if (!validateFiles(newFiles)) {
      // Keep the error if validation fails after removal
    } else {
      setError("");
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="text-sm font-medium text-primary">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div
        onClick={handleClick}
        className={cn(
          "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
          "hover:border-luxury-gold hover:bg-warm-beige/10",
          error ? "border-red-500" : "border-earth-brown/30",
          selectedFiles.length > 0 && "border-luxury-gold bg-warm-beige/5"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
          required={required}
        />

        <div className="flex flex-col items-center space-y-2">
          <Upload className="w-10 h-10 text-earth-brown/50" />
          <div>
            <p className="text-sm font-medium text-primary">
              Click to upload {multiple ? 'files' : 'file'}
            </p>
            {helpText && (
              <p className="text-xs text-muted-foreground mt-1">{helpText}</p>
            )}
            {(maxFiles || minFiles) && (
              <p className="text-xs text-muted-foreground mt-1">
                {minFiles && maxFiles ? (
                  `Select ${minFiles}-${maxFiles} files`
                ) : minFiles ? (
                  `Minimum ${minFiles} files required`
                ) : maxFiles ? (
                  `Maximum ${maxFiles} files allowed`
                ) : null}
              </p>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {/* File Previews */}
      {selectedFiles.length > 0 && (
        <div className="space-y-2 mt-4">
          <p className="text-sm font-medium text-primary">
            Selected Files ({selectedFiles.length})
          </p>
          <div className={cn(
            "grid gap-3",
            previewType === "image" ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4" : "grid-cols-1"
          )}>
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="relative group bg-warm-beige/10 rounded-lg overflow-hidden border border-earth-brown/20"
              >
                {previewType === "image" && previews[index] ? (
                  <div className="aspect-square relative">
                    <img
                      src={previews[index]}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(index);
                        }}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ) : previewType === "video" && previews[index] ? (
                  <div className="aspect-video relative">
                    <video
                      src={previews[index]}
                      className="w-full h-full object-cover"
                      controls
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 p-3">
                    <div className="flex-shrink-0">
                      {file.type.startsWith("image/") ? (
                        <ImageIcon className="w-8 h-8 text-earth-brown" />
                      ) : file.type.startsWith("video/") ? (
                        <Video className="w-8 h-8 text-earth-brown" />
                      ) : (
                        <File className="w-8 h-8 text-earth-brown" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-primary truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
