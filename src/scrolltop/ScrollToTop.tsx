
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Also reset the main content container
    const main = document.querySelector("main");
    if (main) {
      main.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

export default ScrollToTop;
