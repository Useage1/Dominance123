import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import './Tile.css';

interface TileProps {
  image: string;
  title: string;
  details: string;
  description: string;
  onClick?: () => void;
}

export function Tile({ image, title, details, description, onClick }: TileProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="tile"
      style={{
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)'
          : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Image Container with Hover Overlay */}
      <div className="tile-image-container">
        <ImageWithFallback
          src={image}
          alt={title}
          className="tile-image"
        />
        
        {/* Description overlay - only shows on hover over the image */}
        <div
          className="tile-overlay"
          style={{
            transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
          }}
        >
          <p className="tile-description">{description}</p>
        </div>
      </div>

      {/* Title and Details - Always Visible */}
      <div className="tile-content">
        <h3 className="tile-title">{title}</h3>
        <p className="tile-details">{details}</p>
      </div>
    </div>
  );
}
