import LinkButton from "../../ui/LinkButton";
import Button from "../../ui/Button";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getCartKol } from "./carSlice";
import EmptyCart from "./EmptyCart";

function Cart() {
  const username = useSelector(getCartKol);

  const cart = useSelector(getCart);
  // console.log(cart);

  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;
  return (
    <div className="mx-6">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">Your cart, {username}</h2>

      <ul className="disabled-stone-200 mt-3 divide-y border-b">
        {cart.map((item) => (
          <CartItem item={item} key={item.id} />
        ))}
      </ul>

      <div className="mt-6">
        <Button to="/order/new" type={"primary"}>
          Order pizzas
        </Button>
        <Button type="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
