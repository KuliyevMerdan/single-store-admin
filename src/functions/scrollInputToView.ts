export const handleFocus = (ref: any) => {
  setTimeout(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 300); // Timeout for smooth scrolling after keyboard appears
};
