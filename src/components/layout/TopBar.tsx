import React from 'react';
import styles from './TopBar.module.css';

interface TopBarProps {
    projectName: string;
    currentStep: number;
    totalSteps: number;
    status: 'Not Started' | 'In Progress' | 'Shipped';
}

export const TopBar: React.FC<TopBarProps> = ({
    projectName,
    currentStep,
    totalSteps,
    status
}) => {
    let badgeClass = styles.badgeNotStarted;
    if (status === 'In Progress') badgeClass = styles.badgeInProgress;
    if (status === 'Shipped') badgeClass = styles.badgeShipped;

    return (
        <header className={styles.topBar}>
            <div className={styles.projectName}>{projectName}</div>
            <div className={styles.progress}>Step {currentStep} / {totalSteps}</div>
            <div className={`${styles.badge} ${badgeClass}`}>
                {status}
            </div>
        </header>
    );
};
