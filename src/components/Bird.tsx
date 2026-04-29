import { Bird as BirdIcon } from "lucide-react";

interface BirdProps {
  top: number;
  size: number;
}

export const BirdComponent = ({ top, size }: BirdProps) => (
  <div
    className="absolute flex items-center justify-center bg-yellow-400 border-2 border-black rounded-md transition-transform duration-75"
    style={{
      top,
      left: 50,
      width: size,
      height: size,
      transform: `rotate(${(top - 250) / 5}deg)`,
    }}
  >
    <BirdIcon size={size - 10} color="black" />
  </div>
);
