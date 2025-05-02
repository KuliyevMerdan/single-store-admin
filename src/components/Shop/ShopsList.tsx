import ShopCard from "./ShopCard";
import styles from "./ShopsList.module.scss";
import useShops from "../../hooks/useShops";
import { useTranslation } from "react-i18next";
import Loader from "../Loader";
import MoreButton from "../MoreButton";
import { useNavigate } from "react-router-dom";

type Props = {}

const ShopsList: React.FC<Props> = ({}) => {
  const { shops, isFetchingNextPage, fetchNextPage, hasNextPage } = useShops()
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <>
      <div className={styles.grid}>
        {(shops ?? [])?.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
            onClick={() => navigate(`/shop/${shop.id}`)}
          />
        ))}
      </div>

      {shops?.length === 0 && (
        <div className={styles.emptyMessage}>
          {t("NoShops")}
        </div>
      )}

      {isFetchingNextPage ? (
        <div className={styles.spinnerWrapper}>
          <Loader />
        </div>
      ) : (
        <MoreButton
          text={t("More")}
          onClick={() => {
            fetchNextPage();
          }}
          last={!hasNextPage}
        />
      )}
    </>
  )
}

export default ShopsList;
