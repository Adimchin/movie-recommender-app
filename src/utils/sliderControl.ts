export const handleLeftButtonClick = (sliderRef: HTMLElement | null) => {
  const el = sliderRef;

  const scroll = () => {
    if (!el) return;

    // stop at end (right side)
    
      const step = 20;
      el.scrollLeft += step;
   
      requestAnimationFrame(scroll);
  };
  
requestAnimationFrame(scroll);
};
