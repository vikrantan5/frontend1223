import { useState } from 'react';
import '../virtualtryon.css';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import StepIndicator from '@/components/StepIndicator';
import OutfitSlider from '@/components/OutfitSlider';
import OutfitDetails from '@/components/OutfitDetails';
import VirtualAvatar from '@/components/VirtualAvatar';
import SavedSnapshots from '@/components/SavedSnapshots';
import { ArrowLeft } from 'lucide-react';

interface Outfit {
  id: string;
  name: string;
  image: string;
  price: number;
  colors: string[];
  sizes: string[];
  material: string;
  description: string;
}

interface Snapshot {
  id: string;
  outfitName: string;
  timestamp: Date;
  imageData: string;
}

const VirtualTryOn = () => {
  const navigate = useNavigate();
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);

  const handleOutfitSelect = (outfit: Outfit) => {
    setSelectedOutfit(outfit);
    setSelectedColor(outfit.colors[0]);
  };

  const handleSaveSnapshot = () => {
    if (selectedOutfit) {
      const newSnapshot: Snapshot = {
        id: Date.now().toString(),
        outfitName: selectedOutfit.name,
        timestamp: new Date(),
        imageData: ''
      };
      setSnapshots([...snapshots, newSnapshot]);
    }
  };

  const handleDeleteSnapshot = (id: string) => {
    setSnapshots(snapshots.filter(snapshot => snapshot.id !== id));
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="virtualtryon-main-centered">
      <main className="virtualtryon-main">
        <div className="virtualtryon-headercard">
          <h1 className="virtualtryon-title">Virtual Trial Room</h1>
          <p className="virtualtryon-desc">Experience your chosen garment in a realistic 3D environment. Customize size, color, and view with various poses.</p>
        </div>
        <div className="virtualtryon-content-responsive">
          {/* Avatar and Controls */}
          <div className="virtualtryon-avatar-area">
            <div className="virtualtryon-avatarcard">
              <VirtualAvatar 
                outfit={selectedOutfit}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
                onSaveSnapshot={handleSaveSnapshot}
              />
              <div className="virtualtryon-avatar-controls">
                <button className="avatar-control-btn">Walk to front</button>
                <button className="avatar-control-btn">Move side</button>
                <button className="avatar-control-btn">Turn back</button>
              </div>
            </div>
          </div>
          {/* Outfit Closet & Details */}
          <div className="virtualtryon-rightpanel">
            <div className="virtualtryon-closet closet-expanded">
              <div className="closet-title">Closet</div>
              <div className="closet-slider closet-slider-expanded">
                <img src="https://images.unsplash.com/photo-1508742345712-0656a285ac27?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 1" className="closet-dress" onClick={() => handleOutfitSelect({id:'1',name:'Elegant Pleated Midi Dress',image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',price:129,colors:['#e57373','#81c784','#64b5f6','#ffd54f','#ba68c8'],sizes:['S','M','L','XL','XXL'],material:'Silk Blend',description:'A flowy midi dress with delicate pleats, perfect for a sophisticated look, designed for modern elegance.'})} />
                <img src="https://images.unsplash.com/photo-1534534734151-83bc15801803?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 2" className="closet-dress" onClick={() => handleOutfitSelect({id:'2',name:'Chic Summer Dress',image:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',price:99,colors:['#f06292','#4fc3f7','#aed581','#fff176','#a1887f'],sizes:['S','M','L','XL'],material:'Cotton',description:'A breezy summer dress for casual outings and sunny days.'})} />
                <img src="https://images.unsplash.com/photo-1669878601577-dc0711f269ef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 3" className="closet-dress" onClick={() => handleOutfitSelect({id:'3',name:'Classic Black Dress',image:'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',price:149,colors:['#212121','#bdbdbd','#fbc02d','#e57373','#81c784'],sizes:['S','M','L'],material:'Polyester',description:'A timeless black dress for every occasion.'})} />
                <img src="https://images.unsplash.com/photo-1534350131724-2a405f7108cb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 4" className="closet-dress" onClick={() => handleOutfitSelect({id:'4',name:'Modern Red Dress',image:'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',price:139,colors:['#e53935','#fbc02d','#43a047','#1e88e5','#8e24aa'],sizes:['S','M','L','XL'],material:'Linen',description:'A bold red dress for a modern statement.'})} />
                <img src="https://images.unsplash.com/photo-1634294509705-87b207ef352e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 5" className="closet-dress" onClick={() => handleOutfitSelect({id:'5',name:'Pastel Blue Dress',image:'https://images.unsplash.com/photo-1469398715555-76331a6c7c9b?auto=format&fit=crop&w=400&q=80',price:119,colors:['#64b5f6','#ffd54f','#e57373','#81c784','#ba68c8'],sizes:['S','M','L','XL','XXL'],material:'Chiffon',description:'A dreamy pastel blue dress for special occasions.'})} />
                <img src="https://images.unsplash.com/photo-1571823127490-3633ed1540e7?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 6" className="closet-dress" onClick={() => handleOutfitSelect({id:'6',name:'Elegant White Dress',image:'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80',price:159,colors:['#fff','#bdbdbd','#fbc02d','#e57373','#81c784'],sizes:['S','M','L'],material:'Silk',description:'A graceful white dress for timeless elegance.'})} />
                <img src="https://images.unsplash.com/photo-1556227691-add1cf868ff6?q=80&w=1141&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 7" className="closet-dress" onClick={() => handleOutfitSelect({id:'7',name:'Coral Pleated Dress',image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',price:129,colors:['#ff7043','#81c784','#64b5f6','#ffd54f','#ba68c8'],sizes:['S','M','L','XL','XXL'],material:'Silk Blend',description:'A coral pleated dress for a vibrant look.'})} />
                <img src="https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Dress 8" className="closet-dress" onClick={() => handleOutfitSelect({id:'8',name:'Minimalist Black Dress',image:'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',price:149,colors:['#212121','#bdbdbd','#fbc02d','#e57373','#81c784'],sizes:['S','M','L'],material:'Polyester',description:'A minimalist black dress for every occasion.'})} />
              </div>
            </div>
            <div className="virtualtryon-detailscard">
              <div className="details-title">Selected Garment</div>
              <div className="details-imgbox">
                {selectedOutfit && <img src={selectedOutfit.image} alt={selectedOutfit.name} className="details-img" />}
              </div>
              <div className="details-info">
                <div className="details-name">{selectedOutfit ? selectedOutfit.name : 'Select a dress'}</div>
                <div className="details-desc">{selectedOutfit ? selectedOutfit.description : 'Choose a dress from your closet to see details.'}</div>
                {selectedOutfit && (
                  <>
                    <div className="details-material">Material: {selectedOutfit.material}</div>
                    <div className="details-price">${selectedOutfit.price}</div>
                    <div className="details-colors">
                      <span>Colors:</span>
                      {selectedOutfit.colors.map((color) => (
                        <span key={color} className="details-color-swatch" style={{backgroundColor: color}} onClick={() => setSelectedColor(color)}></span>
                      ))}
                    </div>
                    <div className="details-sizes">
                      <span>Size:</span>
                      {selectedOutfit.sizes.map((size) => (
                        <span key={size} className={`details-size-btn${selectedSize === size ? ' selected' : ''}`} onClick={() => setSelectedSize(size)}>{size}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Snapshots Section */}
        <div className="virtualtryon-snapshots">
          <div className="snapshots-title">Saved Snapshots</div>
          <SavedSnapshots 
            snapshots={snapshots}
            onDeleteSnapshot={handleDeleteSnapshot}
          />
          <Button onClick={handleSaveSnapshot} className="snapshots-savebtn">Save Snapshot</Button>
        </div>
  {/* Navigation */}
  <div className="virtualtryon-nav">
    <Button
      onClick={() => navigate("/avatar-creation")}
      variant="outline"
      className="fashion-button-outline"
    >
      <ArrowLeft className="w-4 h-4 mr-2" />
      Back to Avatar Creation
    </Button>
  </div>
      </main>
  </div>
  );
};

export default VirtualTryOn;