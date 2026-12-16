import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ icon, className }) => {
  const Component = icon as React.ComponentType<{ className?: string }>;
  return <Component className={className} />;
};
