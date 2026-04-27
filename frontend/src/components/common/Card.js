import React from 'react';

/**
 * Card - General-purpose card container
 * @param {string}  title      - Optional card header title
 * @param {node}    actions    - Optional header action buttons
 * @param {string}  className  - Extra CSS classes
 * @param {object}  style      - Inline style overrides
 */
const Card = ({ title, actions, children, className = '', style = {} }) => (
    <div className={`card ${className}`} style={style}>
        {(title || actions) && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                {title && <h3 style={{ fontWeight: 700, fontSize: 16, margin: 0 }}>{title}</h3>}
                {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
            </div>
        )}
        {children}
    </div>
);

export default Card;
