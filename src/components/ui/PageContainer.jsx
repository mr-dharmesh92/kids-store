function PageContainer({ children, className = "", narrow = false }) {
  return (
    <div
      className={`mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8 ${
        narrow ? "max-w-5xl" : "max-w-[1400px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default PageContainer;
