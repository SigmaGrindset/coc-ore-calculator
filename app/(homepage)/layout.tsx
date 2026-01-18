import Search from "../ui/search";
import { redHatDisplay } from "../ui/fonts";
import Image from "next/image";

const Layout = ({ children }) => {
  return (
    <div className="2xl:px-60 md:px-20 px-5  pt-40">
      <header className="text-text-white mb-10 flex flex-col items-center gap-6">
        <h1 className={`${redHatDisplay.className} text-4xl font-medium text-center`}>Track your equipment levels</h1>
        <p className="text-base max-w-xl text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci itaque autem nostrum maxime cupiditate sit. Tempore dicta vitae natus nulla.</p>
        <Search placeholder="Your player tag"></Search>
      </header>

      {children}
    </div>

  );
}

export default Layout;
