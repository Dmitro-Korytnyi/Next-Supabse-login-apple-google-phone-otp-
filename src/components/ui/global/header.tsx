import Link from "next/link";
import Image from "next/image";

function Header() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white">
      <div className="container-premium py-8">
        <nav className="flex justify-between items-center h-full">
          <Link
            href={"/"}
            className="w-[158px] h-[48px] flex-shrink-0 hover:opacity-80 transition-opacity duration-200"
          >
            <Image
              src={"/logo.svg"}
              alt="logo"
              height={80}
              width={150}
              className="w-full h-full object-cover mix-blend-multiply"
            />
          </Link>
          <div className="cursor-pointer transition-colors w-[27.44px] h-[19.84px]">
            <Image src={"/icons/menu.svg"} alt="menu" height={100} width={100} />
          </div>
        </nav>
      </div>
      <div className="container-premium border-b border-gray-200 !mx-3 md:mx-4"/>
    </header>
  );
}

export default Header;
