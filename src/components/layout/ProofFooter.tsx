import React from 'react';
import styles from './ProofFooter.module.css';

interface ProofItem {
    id: string;
    label: string;
    checked: boolean;
}

interface ProofFooterProps {
    items: ProofItem[];
    onToggle: (id: string) => void;
}

export const ProofFooter: React.FC<ProofFooterProps> = ({ items, onToggle }) => {
    return (
        <footer className={styles.footer}>
            <div className={styles.checklist}>
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={styles.checkItem}
                        onClick={() => onToggle(item.id)}
                    >
                        <div className={`${styles.checkbox} ${item.checked ? styles.checked : ''}`}>
                            {item.checked && (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </div>
                        <span className={styles.label}>{item.label}</span>
                    </div>
                ))}
            </div>
            {/* Could add a "Done" button or summary here if needed */}
        </footer>
    );
};
