import { useState } from 'react';
import '../avatarCreation.css';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import StepIndicator from '@/components/StepIndicator';
import FaceCapture from '@/components/FaceCapture';
import ColorSelector from '@/components/ColorSelector';
import MeasurementForm from '@/components/MeasurementForm';
import AvatarPreview from '@/components/AvatarPreview';
import { ArrowRight } from 'lucide-react';

const AvatarCreation = () => {
  const navigate = useNavigate();
  const [faceImage, setFaceImage] = useState<string>('');
  const [skinColor, setSkinColor] = useState<string>('#E5B892');
  const [hairColor, setHairColor] = useState<string>('#4A4A4A');
  const [measurements, setMeasurements] = useState({});
  const [isAvatarGenerated, setIsAvatarGenerated] = useState(false);

  const skinColors = [
    { name: 'Light', value: '#F5D7B8' },
    { name: 'Medium', value: '#E5B892' },
    { name: 'Olive', value: '#C4915C' },
    { name: 'Dark', value: '#8B5A3C' },
    { name: 'Deep Brown', value: '#5C3317' }
  ];

  const hairColors = [
    { name: 'Black', value: '#1C1C1C' },
    { name: 'Brown', value: '#4A4A4A' },
    { name: 'Blonde', value: '#D4AF37' },
    { name: 'Red', value: '#A0522D' },
    { name: 'Gray', value: '#808080' }
  ];

  const handleGenerateAvatar = () => {
    setIsAvatarGenerated(true);
  };

  const handleNext = () => {
    navigate('/virtual-try-on');
  };

    return (
      <div className="avatar-ui-root">
        <div className="avatar-ui-header">
          <span className="avatar-ui-appname">3D Avatar Creator</span>
        </div>
    <div className="avatar-ui-main avatar-ui-main-full">
          <div className="avatar-ui-title">Create Your 3D Avatar</div>
          <div className="avatar-ui-desc">Generate a personalized 3D model by providing your measurements or garment sizes.<br/>We'll create an accurate avatar for the perfect fit.</div>
          <div className="avatar-ui-card avatar-ui-stepcard">
            <StepIndicator currentStep={1} />
          </div>
          <div className="avatar-ui-card avatar-ui-facecard">
            <div className="avatar-ui-faceicon"><span className="avatar-ui-faceicon-inner" /></div>
            <div className="avatar-ui-faceinfo">Capture Your Face<br/><span>Allow camera access to capture your facial features for better avatar accuracy</span></div>
            <div className="avatar-ui-facecapture">
              <FaceCapture onCapture={setFaceImage} />
            </div>
          </div>
          <div className="avatar-ui-card avatar-ui-tabs">
            <div className="avatar-ui-tab avatar-ui-tab-active">Manual Measurements</div>
            <div className="avatar-ui-tab">Existing Garment Sizes</div>
          </div>
          <div className="avatar-ui-card avatar-ui-formcard">
            <div className="avatar-ui-formtitle">Manual Measurements</div>
            <div className="avatar-ui-formgrid">
              <div className="avatar-ui-formcol">
                <MeasurementForm onMeasurementsChange={setMeasurements} />
                <div className="avatar-ui-label">Skin Color</div>
                <ColorSelector
                  title="Skin Color"
                  colors={skinColors}
                  selectedColor={skinColor}
                  onColorSelect={setSkinColor}
                />
                <div className="avatar-ui-label" style={{marginTop: '1rem'}}>Hair Color</div>
                <ColorSelector
                  title="Hair Color"
                  colors={hairColors}
                  selectedColor={hairColor}
                  onColorSelect={setHairColor}
                />
              </div>
            </div>
          </div>
          <div className="avatar-ui-card avatar-ui-previewcard">
            <div className="avatar-ui-previewicon avatar-ui-previewicon-3d">
              <AvatarPreview 
                isGenerated={isAvatarGenerated}
                faceImage={faceImage}
                skinColor={skinColor}
                hairColor={hairColor}
              />
            </div>
            <div className="avatar-ui-previewtext">Your Generated Avatar Will Appear Here<br/><span>Complete the form above to generate your 3D avatar</span></div>
            <Button className="avatar-ui-generatebtn" onClick={handleGenerateAvatar}>Generate 3D Avatar</Button>
            {isAvatarGenerated && (
              <Button className="avatar-ui-generatebtn" onClick={handleNext} style={{marginTop: '0.7rem', background: '#222'}}>Next: Try On Outfits <ArrowRight className="w-5 h-5 ml-2" /></Button>
            )}
          </div>
        </div>
      </div>
    );
};

export default AvatarCreation;