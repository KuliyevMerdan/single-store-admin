import { useTranslation } from "react-i18next";
import React from "react";
import { Empty } from "antd";

const EmptyComponent = ({
  height = "50vh",
  emptyHeader = "NoDataYet",
  emptyBody = "",
  fontSize = "var(--ant-font-size-lg)",
  icon,
}: {
  height?: string;
  emptyHeader?: string;
  emptyBody?: string;
  fontSize?: string;
  imageSize?: number;
  icon?: any;
}) => {
  const { t } = useTranslation();

  return (
    <div
      style={{
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: height,
        flexDirection: "column",
      }}
    >
      {icon ? (
        <>
          {icon}
          {/* <img
        src={icon}
        alt="empty icon"
        style={{
          objectFit: "contain",
          marginBottom: "16px",
          width: imageSize,
          height: imageSize,
        }}
      /> */}
          <div style={{ fontSize, marginTop: "16px", width: "80%" }}>
            {t(emptyHeader)}
          </div>
          <div
            style={{
              marginTop: "5px",
              color: "var(--ant-color-text-secondary)",
              fontSize: "var(--ant-font-size-lg)",
            }}
          >
            {t(emptyBody)}
          </div>
        </>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      )}
    </div>
  );
};

export default React.memo(EmptyComponent);
