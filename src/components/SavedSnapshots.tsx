import { useState } from 'react';
import { Button } from './ui/button';
import { X, Download, Share2 } from 'lucide-react';

interface Snapshot {
  id: string;
  outfitName: string;
  timestamp: Date;
  imageData: string;
}

interface SavedSnapshotsProps {
  snapshots: Snapshot[];
  onDeleteSnapshot: (id: string) => void;
}

const SavedSnapshots = ({ snapshots, onDeleteSnapshot }: SavedSnapshotsProps) => {
  const [selectedSnapshot, setSelectedSnapshot] = useState<string | null>(null);

  if (snapshots.length === 0) {
    return (
      <div className="fashion-card p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Saved Snapshots</h3>
        <div className="text-center text-muted-foreground">
          <p className="text-sm">No snapshots saved yet</p>
          <p className="text-xs mt-1">Try on outfits and save your favorite looks!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fashion-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Saved Snapshots</h3>
        <span className="text-sm text-muted-foreground">{snapshots.length} saved</span>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-2">
        {snapshots.map((snapshot) => (
          <div 
            key={snapshot.id}
            className="relative flex-shrink-0 group"
          >
            {/* Snapshot thumbnail */}
            <div 
              className={`w-24 h-32 bg-muted rounded-lg cursor-pointer transition-all hover:scale-105 ${
                selectedSnapshot === snapshot.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedSnapshot(
                selectedSnapshot === snapshot.id ? null : snapshot.id
              )}
            >
              {/* Mock snapshot preview */}
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-10 bg-white/40 rounded-sm mx-auto mb-1" />
                  <p className="text-xs text-card-foreground font-medium truncate px-1">
                    {snapshot.outfitName}
                  </p>
                </div>
              </div>
            </div>

            {/* Delete button (visible on hover) */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDeleteSnapshot(snapshot.id)}
              className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-destructive hover:bg-destructive/80 text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-3 h-3" />
            </Button>

            {/* Timestamp */}
            <p className="text-xs text-muted-foreground text-center mt-1">
              {snapshot.timestamp.toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {/* Snapshot actions */}
      {selectedSnapshot && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedSnapshots;