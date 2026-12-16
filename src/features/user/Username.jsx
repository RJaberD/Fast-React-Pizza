import { useSelector } from "react-redux";

function Username() {
  const username = useSelector((state) => state.user.username);
  if (!username) return null;
  return (
    <div className="mx-3 hidden text-sm font-semibold md:block">{username}</div>
  );
}

export default Username;
///BE BAED
