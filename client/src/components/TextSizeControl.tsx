import type { TextSize } from '../hooks/useTextSize';

interface TextSizeControlProps {
  value: TextSize;
  onChange: (size: TextSize) => void;
}

const sizes: TextSize[] = ['small', 'default', 'large'];

function TextSizeControl({ value, onChange }: TextSizeControlProps) {
  return (
    <div role="group" aria-label="Chat text size">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          aria-label={`${size} text size`}
          aria-pressed={value === size}
          onClick={() => onChange(size)}
        >
          {size.charAt(0).toUpperCase() + size.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default TextSizeControl;
