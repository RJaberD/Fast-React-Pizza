import Header from "./Header";
import CardOverview from "../features/card/CartOverview";
import { Outlet, useNavigation } from "react-router-dom";
import Loader from "./Loader";
//useNavigation => NAZERE
//useNavigate => EJRA KONANDEH
function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  // console.log(navigation);
  // console.log(isLoading);
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] gap-y-3">
      {isLoading && <Loader />}

      <Header />
      <div className="overflow-scroll">
        <main className="mx-auto max-w-3xl">
          <Outlet />
        </main>
      </div>
      <CardOverview />
    </div>
  );
}

export default AppLayout;
