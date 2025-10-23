import { useState, useRef } from 'react';
import { Camera, Upload } from 'lucide-react';
import { Button } from './ui/button';

interface FaceCaptureProps {
  onCapture: (imageData: string) => void;
}

const FaceCapture = ({ onCapture }: FaceCaptureProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      setIsCapturing(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 300, height: 300 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setIsCapturing(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (context) {
        context.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        onCapture(imageData);
        
        // Stop camera
        const stream = video.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        setIsCapturing(false);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setCapturedImage(imageData);
        onCapture(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fashion-card p-6">
      <h3 className="text-lg font-semibold mb-4 text-card-foreground">Face Capture</h3>
      
      <div className="space-y-4">
        {!isCapturing && !capturedImage && (
          <div className="text-center">
            <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center mb-4">
              <Camera className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              <Button 
                onClick={startCamera}
                className="fashion-button-primary w-full"
              >
                <Camera className="w-4 h-4 mr-2" />
                Capture My Face
              </Button>
              <Button 
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="fashion-button-outline w-full"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Photo
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Ensure good lighting for best results
            </p>
          </div>
        )}

        {isCapturing && (
          <div className="text-center">
            <video 
              ref={videoRef} 
              autoPlay 
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <Button 
              onClick={capturePhoto}
              className="fashion-button-primary w-full"
            >
              Take Photo
            </Button>
          </div>
        )}

        {capturedImage && (
          <div className="text-center">
            <img 
              src={capturedImage} 
              alt="Captured face" 
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <Button 
              variant="outline"
              onClick={() => {
                setCapturedImage(null);
                onCapture('');
              }}
              className="fashion-button-outline w-full"
            >
              Retake Photo
            </Button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
};

export default FaceCapture;