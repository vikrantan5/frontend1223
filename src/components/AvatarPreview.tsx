import { User } from 'lucide-react';

interface AvatarPreviewProps {
  isGenerated: boolean;
  faceImage?: string;
  skinColor?: string;
  hairColor?: string;
}

const AvatarPreview = ({ isGenerated, faceImage, skinColor, hairColor }: AvatarPreviewProps) => {
  return (
    <div className="avatar-preview h-96 flex flex-col items-center justify-center p-6">
      {!isGenerated ? (
        <div className="text-center">
          <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center mb-4 mx-auto">
            <User className="w-16 h-16 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-2">
            Your 3D Avatar will appear here
          </h3>
          <p className="text-sm text-muted-foreground">
            Complete the details above to generate your personalized avatar
          </p>
        </div>
      ) : (
        <div className="text-center">
          {/* Dummy 3D Avatar Representation */}
          <div className="relative">
            {/* Avatar Body */}
            <div 
              className="w-32 h-40 rounded-t-full mx-auto mb-4 relative overflow-hidden"
              style={{ backgroundColor: skinColor || '#E5B892' }}
            >
              {/* Face */}
              {faceImage ? (
                <img 
                  src={faceImage} 
                  alt="Avatar face" 
                  className="w-20 h-20 rounded-full object-cover absolute top-2 left-1/2 transform -translate-x-1/2"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-opacity-80 bg-muted absolute top-2 left-1/2 transform -translate-x-1/2" />
              )}
              
              {/* Hair */}
              <div 
                className="w-24 h-16 rounded-t-full absolute -top-2 left-1/2 transform -translate-x-1/2"
                style={{ backgroundColor: hairColor || '#4A4A4A' }}
              />
              
              {/* Simple body shape */}
              <div className="w-16 h-16 bg-gray-300 rounded-lg absolute bottom-0 left-1/2 transform -translate-x-1/2" />
            </div>
            
            {/* Animation effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-accent/10 rounded-lg animate-pulse" />
          </div>
          
          <h3 className="text-lg font-medium text-primary mb-2">
            Avatar Generated!
          </h3>
          <p className="text-sm text-muted-foreground">
            Your personalized 3D avatar is ready for try-on
          </p>
        </div>
      )}
    </div>
  );
};

export default AvatarPreview;