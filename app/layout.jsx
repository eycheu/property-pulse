import "@/assets/styles/global.css";
import React from "react";

export const metadata = {
  title: "Property Pulse",
  description: "Discover Your Dream Property with Property Pulse",
  keywords: "real estate, property listings, homes for sale, apartments, property search",
};

const MainLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <div>{children}</div>
      </body>
    </html>
  );
};

export default MainLayout;
