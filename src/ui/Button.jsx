import { Link } from "react-router-dom";

function Button({ children, disabled, to, type, onClick, round }) {
  const base =
    "text-sm inline-block rounded-full bg-lime-500  font-semibold uppercase  tracking-wide shadow-lg transition-colors duration-200 hover:bg-lime-400 hover:shadow-lime-500/50 focus:bg-lime-400 focus:outline-none focus:ring focus:ring-lime-600 focus:ring-offset-2 disabled:cursor-not-allowed relative z-10 ";

  const styles = {
    primary: base + "px-4 py-3 md:px-6 md:py-4",
    small: base + "py-2 px-4 md:px-5 md:py-2.5 ",
    round: base + "py-1 px-2 md:px-3 md:py-2.5 ",
    secondary:
      "bg-slate-800 text-sm px-8 py-4 m-[-1.5rem] rounded-r-full text-[#cbd5e1] hover:bg-slate-700 inline-block font-semibold uppercase  tracking-wide shadow-lg transition-colors duration-200 hover:bg-lime-400 hover:shadow-slate-500/50 focus:bg-slate-600 focus:outline-none   disabled:cursor-not-allowed",
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  if (onClick)
    return (
      <button onClick={onClick} disabled={disabled} className={styles[type]}>
        {children}
      </button>
    );
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
