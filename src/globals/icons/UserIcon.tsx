import React from 'react';
import IconBase from './IconBase';
import { IconProps } from '@/globals/types';

/**
 * User / Person Icon
 */
const UserIcon: React.FC<IconProps> = ({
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
        {...props}
    >
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </IconBase>
);

export default UserIcon;
