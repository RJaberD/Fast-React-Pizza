import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalPrice, getTotalQuantity } from "./carSlice";
import { formatCurrency } from "../../utils/helpers";

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalQuantity);
  const TotalCartPrice = useSelector(getTotalPrice);
  if (!totalCartQuantity) return null;
  return (
    <div className="flex items-center justify-between bg-slate-900 p-4 text-sm uppercase text-slate-400 transition-transform duration-500 sm:text-base">
      <p className="space-x-2 font-semibold text-slate-300">
        <span>{totalCartQuantity} pizzas</span>
        <span>{formatCurrency(TotalCartPrice)}$</span>
      </p>
      <div className="rounded-3xl bg-lime-500 p-2 text-slate-800">
        <Link to="/cart">Open cart &rarr;</Link>
      </div>
    </div>
  );
}

export default CartOverview;

//reselect
