import { useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // Make sure this import is correct

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // console.log('Route changed to:', pathname, ' - Scrolling to top...'); // Temporarily add this for debugging
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component is intentionally invisible
};

export default ScrollToTop;