import { forwardRef } from 'react';

// Wrapper pour éviter de retaper le "max-w-7xl" et le padding
const SectionWrapper = forwardRef(function SectionWrapper({ id, className, bgClass = "bg-white", containerClassName, children, ...props }, ref) {
  return (
    <section
      id={id}
      ref={ref}
      className={`${bgClass} ${className ? className : ''}`}
      {...props}
    >
      {/* Bloc centré et padding responsive */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName ? containerClassName : ''}`}>
        {children}
      </div>
    </section>
  );
});

export default SectionWrapper;
