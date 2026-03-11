import React from 'react';
import IconBase from './IconBase';
import { IconProps } from '@/globals/types';

const MoreVerticalIcon: React.FC<IconProps> = ({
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
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="5" r="1" />
        <circle cx="12" cy="19" r="1" />
    </IconBase>
);

export default MoreVerticalIcon;
