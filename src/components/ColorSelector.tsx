interface ColorSelectorProps {
  title: string;
  colors: { name: string; value: string; }[];
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

const ColorSelector = ({ title, colors, selectedColor, onColorSelect }: ColorSelectorProps) => {
  return (
    <div className="flex gap-3">
      {colors.map((color) => (
        <button
          key={color.name}
          onClick={() => onColorSelect(color.value)}
          className={`color-swatch${selectedColor === color.value ? ' selected' : ''}`}
          style={{ backgroundColor: color.value }}
          title={color.name}
          aria-label={color.name}
        />
      ))}
    </div>
  );
};

export default ColorSelector;