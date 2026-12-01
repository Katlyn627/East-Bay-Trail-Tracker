import React from 'react';

const BrandedPlaceholderCard = ({ title, subtitle, note }) => {
  return (
    <section className="rounded-2xl border border-earth-clay/30 bg-white p-6 shadow-sm">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-earth-clay">{subtitle}</p>
      <h2 className="mb-3 text-2xl font-heading font-bold text-forest-deep">{title}</h2>
      <p className="rounded-xl border border-forest-evergreen/20 bg-forest-evergreen/5 px-4 py-3 text-sm font-medium text-forest-evergreen">{note}</p>
    </section>
  );
};

export default BrandedPlaceholderCard;
