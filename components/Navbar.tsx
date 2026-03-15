import Image from "next/image";
import Link from "next/link";
import NavItems from "./NavItems";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/">
        <div>
          <Image src="/images/logo.svg" alt="logo" width={46} height={44} />
        </div>
      </Link>

      <div className="flex items-center gap-8">
        <NavItems />
        <Button variant="outline">Sign in</Button>
      </div>
    </nav>
  );
};

export default Navbar;
