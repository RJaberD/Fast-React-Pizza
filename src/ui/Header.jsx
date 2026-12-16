import { Link } from "react-router-dom";
import Searchorder from "../features/order/Searchorder";
import Username from "../features/user/Username";

//BARAY RESPANSIV BOODAN OVERRIGHT MISHE!!! YANI AGE AZ QABL VOJOOD DASHTE BASHE
function Header() {
  return (
    <header className="flex items-center justify-between border-x-8 border-slate-800 bg-lime-500 px-4 py-2 text-center text-2xl uppercase">
      <Link
        to="/"
        className="mx-2 border-x-4 border-slate-800 p-2 tracking-[0.6rem]"
      >
        Fast React Pizza CO.
      </Link>
      <Searchorder />

      <Username />
    </header>
  );
}

export default Header;
