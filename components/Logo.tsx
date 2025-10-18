import Link from "next/link";
import React from "react";
import Image from "next/image";

// import LogoImage from "../public/logo.svg";

const Logo = () => {
  return (
    <Link href={"/"}>
      <Image src="/logo2.svg" alt="Логотип" width={130} height={100} />
    </Link>
  );
};

export default Logo;
