import React from 'react';

export default function FlipLabel({ children, className = '' }) {
  return (
    <span className={`flip-label ${className}`.trim()}>
      <span className='flip-label__front'>{children}</span>
      <span className='flip-label__back' aria-hidden='true'>{children}</span>
    </span>
  );
}
