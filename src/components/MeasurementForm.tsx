import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface MeasurementData {
  age: string;
  gender: string;
  weight: string;
  height: string;
  chest: string;
  waist: string;
  hip: string;
  shoulder: string;
  bodyType: string;
}

interface MeasurementFormProps {
  onMeasurementsChange: (measurements: MeasurementData) => void;
}

const MeasurementForm = ({ onMeasurementsChange }: MeasurementFormProps) => {
  const [measurements, setMeasurements] = useState<MeasurementData>({
    age: '',
    gender: '',
    weight: '',
    height: '',
    chest: '',
    waist: '',
    hip: '',
    shoulder: '',
    bodyType: ''
  });

  const handleInputChange = (field: keyof MeasurementData, value: string) => {
    const updated = { ...measurements, [field]: value };
    setMeasurements(updated);
    onMeasurementsChange(updated);
  };

  return (
    <div className="fashion-card p-6">
      <h3 className="text-lg font-semibold mb-4 text-card-foreground">Manual Measurements</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age" className="text-sm font-medium">Age</Label>
          <Input
            id="age"
            placeholder="e.g., 25"
            value={measurements.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender" className="text-sm font-medium">Gender</Label>
          <Select value={measurements.gender} onValueChange={(value) => handleInputChange('gender', value)}>
            <SelectTrigger className="measurement-input">
              <SelectValue placeholder="Prefer not to say" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="weight" className="text-sm font-medium">Weight</Label>
          <Input
            id="weight"
            placeholder="e.g., 70"
            value={measurements.weight}
            onChange={(e) => handleInputChange('weight', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="height" className="text-sm font-medium">Height</Label>
          <Input
            id="height"
            placeholder="e.g., 175"
            value={measurements.height}
            onChange={(e) => handleInputChange('height', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="chest" className="text-sm font-medium">Chest</Label>
          <Input
            id="chest"
            placeholder="e.g., 95"
            value={measurements.chest}
            onChange={(e) => handleInputChange('chest', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="waist" className="text-sm font-medium">Waist</Label>
          <Input
            id="waist"
            placeholder="e.g., 75"
            value={measurements.waist}
            onChange={(e) => handleInputChange('waist', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="hip" className="text-sm font-medium">Hip</Label>
          <Input
            id="hip"
            placeholder="e.g., 90"
            value={measurements.hip}
            onChange={(e) => handleInputChange('hip', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="shoulder" className="text-sm font-medium">Shoulder</Label>
          <Input
            id="shoulder"
            placeholder="e.g., 45"
            value={measurements.shoulder}
            onChange={(e) => handleInputChange('shoulder', e.target.value)}
            className="measurement-input"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="bodyType" className="text-sm font-medium">Body Type</Label>
          <Select value={measurements.bodyType} onValueChange={(value) => handleInputChange('bodyType', value)}>
            <SelectTrigger className="measurement-input">
              <SelectValue placeholder="Average" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="slim">Slim</SelectItem>
              <SelectItem value="average">Average</SelectItem>
              <SelectItem value="athletic">Athletic</SelectItem>
              <SelectItem value="curvy">Curvy</SelectItem>
              <SelectItem value="plus-size">Plus Size</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default MeasurementForm;