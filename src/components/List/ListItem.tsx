import { TListItem } from ".";
import styles from "../../styles/list.module.scss";

function ListItem({ item }: { item: TListItem }) {
  const {
    icon = "",
    label,
    action = () => console.log("action"),
    actionIcon = "",
    type = "button",
  } = item;
  return (
    <div className={styles["list-item-container"]}>
      {type === "button" ? (
        <div className={styles["list-item"]} onClick={action}>
          <div className={styles["left"]}>
            {icon && (
              <div
                className="icon"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {icon}
              </div>
            )}
            {label && <div className="label">{label}</div>}
          </div>
          {action && <div className="action">{actionIcon}</div>}
        </div>
      ) : (
        label
      )}
    </div>
  );
}

export default ListItem;
