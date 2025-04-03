import { Cell, Image } from "@telegram-apps/telegram-ui";
import "@telegram-apps/telegram-ui/dist/styles.css";
import defaultImageRu from "../../../assets/default_ru.png";
import defaultImageTm from "../../../assets/default_tm.png";
import { useUserStore } from "../../../store/userStore";
import { imageUrl } from "../../../api";
import { TOrderItem } from "../../../types/Order";

const OrderProductCard = ({ product }: { product: TOrderItem }) => {
  const user = useUserStore((state) => state.user);

  const imgSrc = product?.imageUrl
    ? `${imageUrl}${product.imageUrl}`
    : user?.language_code === "ru"
    ? defaultImageRu
    : defaultImageTm;
  return (
    <Cell
      className="cell"
      // subhead={product?.code}
      before={
        <Image
          style={{ width: "60px", height: "60px", objectFit: "contain" }}
          src={imgSrc}
          alt={product.name}
        />
      }
      subtitle={`${product.price} TMT`}
      description={`x ${product?.quantity}`}
      style={{ padding: "0 16px", gap: "16px" }}
      after={`${product?.subtotal} TMT`}
    >
      {product.name}
    </Cell>
  );
};

export default OrderProductCard;
