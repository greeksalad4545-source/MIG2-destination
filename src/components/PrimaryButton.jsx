// package src/components
import React from 'react';

function PrimaryButton({ label, onPressed }) {
  return (
    <button type="button" className="primary-button" onClick={onPressed}>
      {label}
    </button>
  );
}

export default PrimaryButton;