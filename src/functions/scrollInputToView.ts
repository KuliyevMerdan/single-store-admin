export const handleFocus = (ref: any) => {
  setTimeout(() => {
    console.log("scrolling onto view");
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 300); // Timeout for smooth scrolling after keyboard appears
};
