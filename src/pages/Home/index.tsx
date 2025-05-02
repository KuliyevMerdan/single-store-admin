import Dashboard from "../Dashboard";
import Loader from "../../components/Loader";
import { useShopStaticStore } from "../../store/shopStore";

const Home = () => {
  const shopData = useShopStaticStore((state) => state.shopData);

  return !shopData?.data?.id || shopData?.data?.id === "new" ? (
    <Loader />
  ) : (
    <Dashboard />
  );

  return <Dashboard />;
};
export default Home;
