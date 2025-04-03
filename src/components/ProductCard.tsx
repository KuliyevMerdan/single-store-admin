import { Cell, Image, IconButton } from "@telegram-apps/telegram-ui";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useNavigate } from "react-router-dom";
import { imageUrl } from "../api";
import { FaChevronRight } from "react-icons/fa";
import defaultImageRu from "../assets/default_ru.png";
import defaultImageTm from "../assets/default_tm.png";
import { useUserStore } from "../store/userStore";
import { TProduct } from "../types/Product";

const ProductCard = ({ product }: { product: TProduct }) => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);

  const imgSrc = product?.imageUrl
    ? `${imageUrl}${product.imageUrl}`
    : user?.language_code === "ru"
    ? defaultImageRu
    : defaultImageTm;
  return (
    <Cell
      className="cell"
      before={<Image size={48} src={imgSrc} alt={product.name} />}
      subtitle={product.categoryName}
      description={`${product.price} TMT`}
      style={{ padding: "8px 16px" }}
      onClick={() => navigate(`/products/${product.id}`)}
      after={
        <IconButton
          size="s"
          mode="plain"
          style={{ color: "var(--tg-theme-hint-color)" }}
        >
          <FaChevronRight />
        </IconButton>
      }
    >
      {product.name}
    </Cell>
  );
};

export default ProductCard;
