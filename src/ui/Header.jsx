import { Link } from "react-router-dom";
import Searchorder from "../features/order/Searchorder";
import Username from "../features/user/Username";

//BARAY RESPANSIV BOODAN OVERRIGHT MISHE!!! YANI AGE AZ QABL VOJOOD DASHTE BASHE
function Header() {
  return (
    <header className="flex items-center justify-between gap-2 bg-lime-500 px-1 py-2 text-center text-xs uppercase sm:px-4 sm:text-base md:py-4 md:text-xl">
      <Link
        to="/"
        className="border-x-4 border-slate-800 px-2 tracking-[0.2rem] sm:tracking-[0.3rem] md:tracking-[0.1rem] lg:tracking-[0.5rem]"
      >
        Fast React Pizza CO.
      </Link>
      <Searchorder />

      <Username />
    </header>
  );
}

export default Header;
