import React from 'react';
import './SkeletonLoader.css';

interface SkeletonLoaderProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string | number;
  height?: string | number;
  count?: number;
  className?: string;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'text',
  width = '100%',
  height,
  count = 1,
  className = ''
}) => {
  const defaultHeight = {
    text: '1em',
    circular: '40px',
    rectangular: '200px',
    card: '300px'
  };

  const skeletonHeight = height || defaultHeight[variant];

  const skeletonStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof skeletonHeight === 'number' ? `${skeletonHeight}px` : skeletonHeight,
  };

  const skeletonClass = `skeleton skeleton-${variant} ${className}`;

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={skeletonClass} style={skeletonStyle} />
      ))}
    </>
  );
};

export default SkeletonLoader;
