import { Divider } from "antd";
import styles from "../../styles/list.module.scss";
import ListItem from "./ListItem";
import React from "react";

export type TListItem = {
  icon?: any;
  label?: any;
  action?: any;
  actionIcon?: any;
  type?: string;
  value?: any;
  displayed?: boolean;
};

type TProps = {
  list: TListItem[];
  header?: string;
  hint?: string;
  style?: any;
  listWithHeaderStyle?: any;
};

function List(props: TProps) {
  const { list, header = "", hint = "", style, listWithHeaderStyle } = props;
  return (
    <div className={styles["list-with-header-hint"]} style={style}>
      <div
        className={styles["list-with-header"]}
        style={{
          ...listWithHeaderStyle,
          padding: header ? "16px" : "0px 16px",
        }}
      >
        {header && <div className={styles["header"]}>{header}</div>}
        <div className={styles["list-container"]}>
          {list?.map((item, index) => {
            const { displayed = true } = item;
            return displayed ? (
              <React.Fragment key={index}>
                <ListItem key={item?.label} item={item} />
                {index !== list?.length - 1 && (
                  <Divider style={{ margin: 0 }} />
                )}
              </React.Fragment>
            ) : null;
          })}
        </div>
      </div>
      {hint && <div className={styles["hint"]}>{hint}</div>}
    </div>
  );
}

export default List;
