import React from 'react';

// Keeps a wide diagram at its natural size on small screens and scrolls it sideways, instead of widening the page.
export default function ScrollFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="max-w-full overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      <div className="max-lg:w-max max-lg:min-w-full">{children}</div>
    </div>
  );
}
