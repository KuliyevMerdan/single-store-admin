import { Modal } from "@telegram-apps/telegram-ui";
import styled from "styled-components";
import { TShopStatus } from "../../types/shop";
import { useTranslation } from "react-i18next";
import { getTranslation } from "../../functions/getTranslation";

type Props = {
  label?: boolean;
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
  active?: any;
  statuses?: TShopStatus[];
  onChange?: (status: any) => void;
  buttonStyle?: React.CSSProperties;
}

const StyledModal = styled(Modal)`
  border-radius: 0;
  max-height: 100vh;
  min-height: 75vh;
  && {
    background-color: var(--ant-color-surface) !important;
    backdrop-filter: blur(100px); /* Adjustimport { Modal } from '@telegram-apps/telegram-ui';
 the value for the desired blur */import { getTranslation } from '../../functions/getTranslation';

    -webkit-backdrop-filter: blur(100px);
  }
  margin: 0 !impotant;
  & .ant-select-selector {
    border-radius: 2px;
  }
  & .ant-picker {
    border-radius: 2px;
  }
`;

const StatusModal: React.FC<Props> = ({
  label = true,
  isOpen = false,
  setIsOpen = () => {},
  active = 0,
  statuses = [],
  onChange = () => {},
  buttonStyle = {},
}) => {
  const { t, i18n } = useTranslation();

  return (
    <>
    {
      label &&(
        <button
        style={{
          padding: "5px 0px",
          cursor: "pointer",
          display: "block",
          justifyContent: "space-between",
          width: "100%",
          gap: "10px",
          ...buttonStyle,
        }}
        onClick={(e) => {setIsOpen(true)
          e.stopPropagation();
          e.preventDefault();
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            gap: "10px",
            justifyContent: "space-between",
            textTransform: "capitalize",
          }}
        >
          {t("Status")}
        </div>
      </button>
      )
    }
      <StyledModal
        open={isOpen}
        onOpenChange={(e) => { setIsOpen(e) }}
        dismissible={true}
      >
        <div style={{ padding: "20px" }}>
          {statuses.map((status) => (
            <div
              key={status.id}
              onClick={() => onChange(status)}
              style={{
                padding: "10px",
                cursor: "pointer",
                borderRadius: "4px",
                marginBottom: "10px",
                border: status.id === active ? "1px solid green" : "1px solid rgba(125, 125, 125, 0.5)",
                textTransform: "capitalize",
              }}
            >
              {getTranslation(status, "name", i18n.language)}
            </div>
          ))}
        </div>
      </StyledModal>
    </>
  )
}

export default StatusModal;