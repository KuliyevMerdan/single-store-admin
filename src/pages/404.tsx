import { styled } from "styled-components";
import { Result } from "antd";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@telegram-apps/telegram-ui";

const StyledDiv = styled("div")`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: calc(100vh - 64px);
`;

function NotFound() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <StyledDiv>
      <Result
        status="404"
        title="404"
        subTitle={t("pageNotFound")}
        extra={
          <Button mode="filled" onClick={() => navigate("/")}>
            {t("Home")}
          </Button>
        }
      />
    </StyledDiv>
  );
}

export default NotFound;
