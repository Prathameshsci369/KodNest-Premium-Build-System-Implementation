import React from 'react';
import styles from './Workspace.module.css';

interface WorkspaceProps {
    mainContent: React.ReactNode;
    sidePanel: React.ReactNode;
}

export const Workspace: React.FC<WorkspaceProps> = ({ mainContent, sidePanel }) => {
    return (
        <div className={styles.workspace}>
            <main className={styles.primary}>
                {mainContent}
            </main>
            <aside className={styles.secondary}>
                {sidePanel}
            </aside>
        </div>
    );
};
