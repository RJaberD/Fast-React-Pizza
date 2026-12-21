import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getTotalPrice } from "../card/carSlice";
import EmptyCart from "../card/EmptyCart";
import store from "../../store";
import { formatCurrency } from "../../utils/helpers";
import { useState } from "react";
import { fetchAddress } from "../user/userSlice";
// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

// const fakeCart = [
//   {
//     pizzaId: 12,
//     name: "Mediterranean",
//     quantity: 2,
//     unitPrice: 16,
//     totalPrice: 32,
//   },
//   {
//     pizzaId: 6,
//     name: "Vegetale",
//     quantity: 1,
//     unitPrice: 13,
//     totalPrice: 13,
//   },
//   {
//     pizzaId: 11,
//     name: "Spinach and Mushroom",
//     quantity: 1,
//     unitPrice: 15,
//     totalPrice: 15,
//   },
// ];

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
  const isLoadingAddress = addressStatus === "loading";

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const formErrors = useActionData();

  const dispatch = useDispatch();

  const cart = useSelector(getCart);
  console.log(cart);
  const totalCartPrice = useSelector(getTotalPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;
  if (!cart.length) return <EmptyCart />;

  return (
    <div className="space-y-5 px-4">
      <h2 className="my-8 text-xl font-bold">Ready to order? Let's go!</h2>

      {/* COM PONNET KHOD REACT-ROUTERE */}
      {/* <Form method="POST" action="/order/new"> */}
      <Form method="POST" className="">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name:</label>
          <input
            type="text"
            name="customer"
            required
            className="input grow"
            defaultValue={username}
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number:</label>
          <div className="grow">
            <input type="tel" name="phone" required className="input w-full" />
            {formErrors?.phone && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address:</label>
          <div className="grow">
            <input
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
              className="input w-full"
            />
            {addressStatus === "error" && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {errorAddress}
              </p>
            )}
          </div>

          {!position.latiude && !position.longitude && (
            <span className="md:top[0px] absolute right-1 top-[35px] sm:top-[5px]">
              <Button
                disabled={isLoadingAddress || isLoadingAddress}
                type="small"
                onClick={(e) => {
                  e.preventDefault(); //FORM RO SUBMIT MIKONE
                  dispatch(fetchAddress());
                }}
              >
                Go position
              </Button>
            </span>
          )}
        </div>

        <div className="mb-12 flex items-center gap-5">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="h-5 font-medium accent-slate-800 focus:outline-none focus:ring focus:ring-slate-800 focus:ring-offset-1 md:px-6"

            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position.longitude && position.latiude
                ? `${position.latiude}, ${position.longitude}`
                : ""
            }
          />

          <Button disabled={isSubmitting} type="primary">
            {isSubmitting
              ? "Placing Order ..."
              : `Order now from ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formDataName = await request.formData();
  const date = Object.fromEntries(formDataName);

  console.log(date);

  const order = {
    ...date,
    cart: JSON.parse(date.cart),
    priority: date.priority === "true",
  };

  console.log(order);
  const errors = {};
  if (!isValidPhone(date.phone))
    errors.phone = "lotfa shomarat roo dorost vared kon DALQAK";
  if (Object.keys(errors).length > 0) return errors;

  //agar hame chi dorost bood
  const newOrder = await createOrder(order);

  //do not over use!
  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`); //HAMISHE YCHI BAYAD RETURN KONI //HAMOON NAVIGATE VALI BARAY TAVABE N COMPONNENT!!
}

export default CreateOrder;
