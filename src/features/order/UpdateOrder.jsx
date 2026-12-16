import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../../services/apiRestaurant";
function UpdateOrder({ order }) {
  //   console.log(status);
  //   console.log(order.priority);

  const fetcher = useFetcher();

  return (
    //safhe roo apdate mikone na rerender
    <fetcher.Form method="PATCH" className="text-right">
      <Button type="primary">Make Proriorty</Button>
    </fetcher.Form>
  );
}
export default UpdateOrder;
export async function action({ request, params }) {
  const data = { priority: true };
  await updateOrder(params.orderID, data);
  return null;
}
