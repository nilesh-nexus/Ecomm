import Image from "next/image";
import logoImg from "@public/n-logo.png";

const LogoComponent = () => {
  return (
    <div style={{ width: "auto", height: "auto" }}>
      <Image
        src={logoImg}
        alt="Logo"
        width={35}   // Ideal desktop width
        height={30}   // Ideal height for navbars
        style={{ height: "auto", width: "auto", maxWidth: "100%" }}
        priority // improves loading performance for critical images
      />
    </div>
  );
};

export default LogoComponent;
