import styles from "./ShopCard.module.scss";
import Image from "../Image/Image";
import { imageUrl } from "../../api";
import { Divider } from "@telegram-apps/telegram-ui";
import { getTranslation } from "../../functions/getTranslation";
import { useTranslation } from "react-i18next";

interface ShopCardProps {
  shop: any;
  onClick?: () => void;
}

const ShopCard: React.FC<ShopCardProps> = ({
  shop,
  onClick = () => {},
}) => {
  const { i18n } = useTranslation();
  return (
    <div onClick={onClick} className={styles.card}>
      <div className={styles.imageWrapper}>
        {(shop?.imageUrl === '' || shop?.imageUrl === null || shop?.imageUrl === undefined) ? (
          <div className={styles.placeholder}>
            <img
              src={`/default_tm.png`}
              alt={shop?.shopName}
              loading="lazy"
            />
          </div>
        ) : (
          <Image
            src={`${imageUrl}/${shop?.imageUrl}`}
            alt={shop?.shopName!}
            fill={true}
          />
        )}
      </div>

      <div className={`${styles.content}`}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <h2 className={styles.shopName}>{shop?.shopName}</h2>
          </div>
        </div>

        <div className={styles.description}>
          <p>{shop?.description}</p>
        </div>
      </div>
      <Divider />
      <div className={`${styles.status}`}>
        {getTranslation(shop.status, "name", i18n.language)}
      </div>
    </div>
  );
};

export default ShopCard;
