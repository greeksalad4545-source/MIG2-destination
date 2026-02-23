package src/components/PrimaryButton.jsx
import React from 'react';
import PropTypes from 'prop-types';

/**
 * PrimaryButton component renders a styled button for primary actions.
 *
 * @param {Object} props - Component props.
 * @param {string} props.label - Text displayed inside the button and used for aria-label. (required)
 * @param {function} props.onClick - Callback invoked on button click. (required)
 * @param {string} [props.className] - Optional custom CSS class(es) for additional styling.
 * @returns {JSX.Element} Rendered button element.
 */
function PrimaryButton({ label, onClick, className }) {
  const defaultStyle = {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    backgroundColor: '#0069d9',
    color: '#ffffff',
    border: 'none',
    cursor: 'pointer',
  };
  const classes = ['primary-button'];
  if (className) {
    classes.push(className);
  }
  return (
    <button
      type="button"
      className={classes.join(' ')}
      style={defaultStyle}
      onClick={onClick}
      aria-label={label}
    >
      {label}
    </button>
  );
}

PrimaryButton.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export { PrimaryButton };
export default PrimaryButton;