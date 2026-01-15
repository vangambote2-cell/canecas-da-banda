
import React from 'react';

interface SectionWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, subtitle, children }) => {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto w-full border-b border-zinc-800 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h2 className="text-3xl md:text-5xl font-brand text-yellow-500 mb-2 uppercase tracking-tighter">{title}</h2>
        {subtitle && <p className="text-zinc-400 text-lg max-w-2xl">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
};
