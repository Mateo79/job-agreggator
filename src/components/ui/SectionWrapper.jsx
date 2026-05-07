import { forwardRef } from 'react';

const SectionWrapper = forwardRef(({ id, className = "", bgClass = "bg-white", containerClassName = "", children, ...props }, ref) => {
  return (
    <section
      id={id}
      ref={ref}
      className={`${bgClass} ${className}`}
      {...props}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
});

SectionWrapper.displayName = 'SectionWrapper';
export default SectionWrapper;
