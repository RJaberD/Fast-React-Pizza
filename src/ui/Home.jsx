import CreateUser from "../features/user/CreateUser";
import { useSelector } from "react-redux";
import Button from "./Button";

function Home() {
  const username = useSelector((state) => state.user.username);
  return (
    <div className="text-center sm:my-4">
      <h1 className="text-stale-900 mb-10 px-1 text-center text-xl font-semibold md:text-3xl">
        The best pizza.
        <br />
        <span className="text-lime-600">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {username === "" ? (
        <CreateUser />
      ) : (
        <Button to="/menu" type="primary">
          BORO BE MENU, {username}
        </Button>
      )}
    </div>
  );
}

export default Home;
