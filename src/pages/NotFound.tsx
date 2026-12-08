import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
  <div className="flex min-h-screen items-center justify-center bg-white text-black dark:bg-dark-blue-gradient dark:text-white">
      <div className="text-center">
        <h1 className="type-display mb-4 text-foreground">404</h1>
        <p className="type-body-lg mb-4 text-muted-foreground">
          Page not found
        </p>
        <a href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
