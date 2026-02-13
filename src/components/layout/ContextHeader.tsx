import React from 'react';
import styles from './ContextHeader.module.css';

interface ContextHeaderProps {
    title: string;
    description: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({ title, description }) => {
    return (
        <div className={styles.header}>
            <h1 className={styles.headline}>{title}</h1>
            <p className={styles.subtext}>{description}</p>
        </div>
    );
};
