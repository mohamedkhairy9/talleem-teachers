import React from 'react';
import IconBase from './IconBase';
import { IconProps } from '@/globals/types';

const DownloadIcon: React.FC<IconProps> = ({
    width,
    height,
    className,
    ...props
}) => (
    <IconBase
        width={width}
        height={height}
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </IconBase>
);

export default DownloadIcon;
