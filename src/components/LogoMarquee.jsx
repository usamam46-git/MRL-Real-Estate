import React from "react";

const logos = [
  "https://themrl.com/wp-content/uploads/2019/09/Sunrays-Textile-Mills-150x135.png",
  "https://themrl.com/wp-content/uploads/2019/09/Siemens-Telenor-project-150x115.png",
  "https://themrl.com/wp-content/uploads/2019/09/Fazal-Cloth-Textile-Mills-150x150.png",
  "https://themrl.com/wp-content/uploads/2019/09/Fatima-Fertilizer-Limited-150x116.png",
  "https://themrl.com/wp-content/uploads/2019/09/Fatima-Enterprises-150x97.png",
  "https://themrl.com/wp-content/uploads/2019/09/Carolina-Textile-Mills-139x150.png",
  "https://themrl.com/wp-content/uploads/2019/09/Habib-Rafiq-Pvt.-Ltd-HRL-150x60.png",
  "https://themrl.com/wp-content/uploads/2019/09/Indus-Group-of-Companies-150x125.png",
  "https://themrl.com/wp-content/uploads/2019/09/Allah-Wasaya-Textile-Mills-150x101.png",
  "https://themrl.com/wp-content/uploads/2019/09/Fatima-Fertilizer-Limited-150x116.png",
  "https://themrl.com/wp-content/uploads/2019/09/Bakhtawar-Amin-Medical-College-and-Hospital-project-121x150.png",
  "https://themrl.com/wp-content/uploads/2019/09/Habib-Rafiq-Pvt.-Ltd-HRL-150x60.png",
];

const LogoMarquee = () => {
  return (
    <div className="w-full h-[250px] bg-white flex items-center overflow-hidden relative">
      <div className="flex animate-marquee space-x-16">
        {logos.concat(logos).map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`logo-${index}`}
            className="h-20 w-auto object-contain hover: scale-3d transition duration-300"
          />
        ))}
      </div>
      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
    </div>
  );
};

export default LogoMarquee;
