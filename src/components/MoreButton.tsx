import { Spinner } from "@telegram-apps/telegram-ui";
import { FaChevronDown } from "react-icons/fa6";

type Props = {
  text: string;
  last?: boolean;
  loading?: boolean;
  className?: string;
  onClick?: any
}

const MoreButton: React.FC<Props> = ({
  text,
  last = false,
  loading = false,
  className = "",
  onClick = () => {}
}) => {
  if(last) {
    return null
  }

  return(
    <div className={`w-full p-4 flex justify-center items-center text-blue-500 ${className}`}>
      {
        !loading ? (
          <span
            onClick={onClick}
            className="flex justify-center gap-2 items-center cursor-pointer"
          >
            {
              !last &&
              <>
                {text} <FaChevronDown />
              </>
            }
          </span>
        ) : (
          <Spinner size="m" />
        )
      }
    </div>
  )
} 
export default MoreButton;