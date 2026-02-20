import Image from "next/image";
import Link from "next/link";
import NavItems from "./NavItems";
import DropDownMenu from "./DropDownMenu";

function Header() {
  return (
    <header className="sticky top-0 container">
      <div className="container header-wrapper">
        <Link href={"/"}>
          <Image
            src={"/assets/images/logo.png"}
            alt={"Stocks Market Logo"}
            width={130}
            height={30}
            className="h-8 w-auto cursor-pointer"
          />
        </Link>
        <nav className="hidden sm:block">
          <NavItems />
        </nav>
        <DropDownMenu />
      </div>
    </header>
  );
}

export default Header;

/*
    Header
        Logo    Horizontal Nav (sm:shown)      ProfileDropdown

    ProfileDropdown
        Logout  Vertical Nav (sm:hidden)
    
    Logout
        Avatar  Info  
*/
