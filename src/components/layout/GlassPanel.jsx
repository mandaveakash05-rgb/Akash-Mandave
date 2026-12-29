/* src/components/layout/GlassPanel.jsx */
import React from 'react';
import './GlassPanel.css';

export const GlassPanel = ({ children, className = '' }) => (
  <div className={`glass ${className}`}> {children} </div>
);
