import { Banner, Button } from "@telegram-apps/telegram-ui";
import { useNavigate } from "react-router-dom";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { useShopStaticStore } from "../store/shopStore";
import defaultBgImg from "../assets/shop_background_placeholder.png";
import styles from "../styles/dashboard.module.scss";
import { FaChevronRight } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { imageUrl } from "../api";

const BannerSection = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const shopData = useShopStaticStore((state) => state.shopData);

  const imgSrc = shopData?.data?.image?.serverImage
    ? `${imageUrl}${shopData?.data?.image?.serverImage}`
    : defaultBgImg;
  return (
    <Banner
      background={
        <div className={styles["banner-img"]}>
          <img
            alt="Nasa streams"
            src={imgSrc}
            style={{ width: "100%", objectFit: "cover" }}
          />
          <div className={styles["img-cover"]}></div>
        </div>
      }
      header={
        <div className={styles["banner-header"]}>
          {shopData?.data?.shopName || "Plant shop"}
        </div>
      }
      type="section"
      className={styles["dashboard-banner"]}
    >
      <Button
        size="s"
        onClick={() => navigate("/shop")}
        mode="filled"
        className={styles["edit-button"]}
      >
        <MdEdit />
      </Button>
      <Button
        size="s"
        onClick={() => navigate("/shop")}
        mode="filled"
        className={styles["view-store-button"]}
        after={<FaChevronRight />}
      >
        {t("ViewStore")}
      </Button>
    </Banner>
  );
};

export default BannerSection;
