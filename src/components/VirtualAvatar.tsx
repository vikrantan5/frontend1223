import { useState } from 'react';
import { Button } from './ui/button';
import { RotateCcw, ZoomIn, ZoomOut, Camera } from 'lucide-react';

interface VirtualAvatarProps {
  outfit?: any;
  selectedColor?: string;
  selectedSize?: string;
  onSaveSnapshot: () => void;
}

const VirtualAvatar = ({ outfit, selectedColor, selectedSize, onSaveSnapshot }: VirtualAvatarProps) => {
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pose, setPose] = useState('front');

  const poses = [
    { id: 'front', label: 'Walk to front' },
    { id: 'side', label: 'Move side' },
    { id: 'back', label: 'Turn back' }
  ];

  const handleRotate = () => {
    setRotation(rotation + 90);
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.2, 0.5));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-card-foreground">Your Virtual Avatar</h3>
      
      {/* Avatar Display */}
      <div className="avatar-preview h-96 relative overflow-hidden">
        <div 
          className="w-full h-full flex items-center justify-center transition-transform duration-300"
          style={{ 
            transform: `rotate(${rotation}deg) scale(${zoom})`,
          }}
        >
          {/* 3D Avatar Representation */}
          <div className="relative">
            {/* Avatar Body with outfit */}
            <div className="w-32 h-48 relative">
              {/* Head */}
              <div 
                className="w-20 h-20 rounded-full mx-auto mb-2 bg-gradient-to-b from-yellow-200 to-yellow-300"
                style={{ backgroundColor: '#E5B892' }}
              />
              
              {/* Hair */}
              <div 
                className="w-24 h-12 rounded-t-full absolute top-0 left-1/2 transform -translate-x-1/2 bg-gray-800"
              />
              
              {/* Body with outfit */}
              <div 
                className={`w-24 h-32 mx-auto rounded-lg relative ${
                  outfit ? 'outfit-applied' : 'bg-gray-300'
                }`}
                style={{
                  backgroundColor: selectedColor || (outfit?.colors?.[0]) || '#E5E5E5',
                  background: outfit ? `linear-gradient(135deg, ${selectedColor || outfit.colors[0]}, ${outfit.colors[1] || selectedColor || outfit.colors[0]})` : undefined
                }}
              >
                {outfit && (
                  <div className="absolute inset-0 bg-white/10 rounded-lg" />
                )}
                
                {/* Arms */}
                <div className="absolute -left-4 top-2 w-3 h-12 bg-yellow-200 rounded-full transform rotate-12" />
                <div className="absolute -right-4 top-2 w-3 h-12 bg-yellow-200 rounded-full transform -rotate-12" />
              </div>
              
              {/* Legs */}
              <div className="flex gap-1 justify-center mt-1">
                <div className="w-3 h-16 bg-blue-300 rounded-full" />
                <div className="w-3 h-16 bg-blue-300 rounded-full" />
              </div>
            </div>

            {/* Outfit label */}
            {outfit && (
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                <p className="text-xs font-medium text-primary">{outfit.name}</p>
                <p className="text-xs text-muted-foreground">Size: {selectedSize || 'M'}</p>
              </div>
            )}
          </div>
        </div>

        {/* Controls overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            className="h-8 w-8 p-0"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            className="h-8 w-8 p-0"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRotate}
            className="h-8 w-8 p-0"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Pose Controls */}
      <div className="flex gap-2 justify-center">
        {poses.map((poseOption) => (
          <Button
            key={poseOption.id}
            variant={pose === poseOption.id ? "default" : "outline"}
            size="sm"
            onClick={() => setPose(poseOption.id)}
            className="fashion-button-outline text-xs"
          >
            {poseOption.label}
          </Button>
        ))}
      </div>

      {/* Save Snapshot */}
      <Button
        onClick={onSaveSnapshot}
        variant="outline"
        className="w-full fashion-button-outline"
      >
        <Camera className="w-4 h-4 mr-2" />
        Save Snapshot
      </Button>
    </div>
  );
};

export default VirtualAvatar;