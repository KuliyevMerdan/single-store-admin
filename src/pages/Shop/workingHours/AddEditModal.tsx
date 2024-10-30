import "@telegram-apps/telegram-ui/dist/styles.css";
import styled from "styled-components";
import { Button, Modal } from "@telegram-apps/telegram-ui";
import { useShopStore } from "../../../store/shopStore";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { weekDayDetector } from "../../../functions/weekDayDetector";
import styles from "../../../styles/workingHours.module.scss";
import List from "../../../components/List";
import { Select, TimePicker } from "antd";
import dayjs from "dayjs";
import { deleteWorkingHour, updateWorkingHour } from "../../../api/shopApi";
import { TWorkingHour } from "../../../types/shop";

const StyledModal = styled(Modal)`
  border-radius: 0;
  max-height: 100vh;
  min-height: 75vh;
  && {
    background-color: rgba(0, 0, 0, 0.4) !important;
    backdrop-filter: blur(50px); /* Adjust the value for the desired blur */
    -webkit-backdrop-filter: blur(10px);
  }
  margin: 0 !impotant;
  & .ant-select-selector {
    border-radius: 2px;
  }
  & .ant-picker {
    border-radius: 2px;
  }
`;

const StyledSelectDiv = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const AddEditModal = ({
  selectedWorkingHour,
}: {
  selectedWorkingHour: TWorkingHour | string;
}) => {
  const shopSendInfo = useShopStore((state) => state.shopSendInfo);
  const setShopSendInfo = useShopStore((state) => state.setShopSendInfo);
  const handleSaveWorkingHours = useShopStore(
    (state) => state.handleSaveWorkingHours
  );
  const { t } = useTranslation();
  const [workingHour, setWorkingHour] = useState<any>();
  const isNew =
    typeof selectedWorkingHour === "string" && selectedWorkingHour === "new";
  const [isAllChecked, setIsAllChecked] = useState(false);
  const setIsWorkHourModalOpen = useShopStore(
    (state) => state.setIsWorkHourModalOpen
  );
  const isWorkHourModalOpen = useShopStore(
    (state) => state.isWorkHourModalOpen
  );
  const existingWeekDays = shopSendInfo?.workingHours?.map((workHour) =>
    Number(workHour.weekDay)
  );

  let weekDayOptions = [1, 2, 3, 4, 5, 6, 0]?.map((weekDay) => ({
    label: weekDayDetector(weekDay),
    value: weekDay,
  }));
  weekDayOptions = weekDayOptions?.filter(
    (weekDay) =>
      !existingWeekDays?.includes(weekDay?.value) ||
      ((selectedWorkingHour as TWorkingHour)?.weekDay &&
        (selectedWorkingHour as TWorkingHour)?.weekDay) == weekDay?.value
  );

  const isSaveDisabled =
    !workingHour?.startTime ||
    !workingHour?.endTime ||
    !workingHour?.weekDays?.length;

  useEffect(() => {
    if (!isNew) {
      setWorkingHour({
        ...(selectedWorkingHour as TWorkingHour),
        weekDays: selectedWorkingHour
          ? [(selectedWorkingHour as TWorkingHour).weekDay]
          : [],
      });
    } else {
      setWorkingHour({
        weekDays: undefined,
        startTime: undefined,
        endTime: undefined,
      });
    }

    setIsAllChecked(false);

    //eslint-disable-next-line
  }, [selectedWorkingHour, isWorkHourModalOpen]);

  const handleModalToggle = (e: any) => {
    setIsWorkHourModalOpen(e);
  };
  const handleInputChange = (value: any, type: string) => {
    if (type !== "weekDays") {
      setWorkingHour({ ...workingHour, [type]: dayjs(value)?.format("HH:mm") });
    } else {
      setIsAllChecked(value?.length === weekDayOptions?.length);
      setWorkingHour({ ...workingHour, [type]: value });
    }
  };
  const handleSelectAll = (checked: boolean) => {
    setIsAllChecked(checked);
    let tempValue: number[] = [];
    if (checked) {
      tempValue = weekDayOptions?.map((day) => day?.value);
    } else {
      tempValue = [];
    }
    setWorkingHour({ ...workingHour, weekDays: tempValue });
  };
  const handleSaveWorkHour = () => {
    const shopSendInfoCopy = { ...shopSendInfo };
    const selectedWeekDays = workingHour?.weekDays || [];

    const workingHoursCopy = shopSendInfoCopy.workingHours
      ? [...shopSendInfoCopy.workingHours!]
      : [];

    let existingEntryIndex: any = 0;
    selectedWeekDays.forEach((weekDay: number) => {
      existingEntryIndex = shopSendInfoCopy.workingHours?.findIndex(
        (workHour) => workHour.weekDay == weekDay
      );

      const newWorkingHour = {
        weekDay,
        startTime: workingHour?.startTime,
        endTime: workingHour?.endTime,
      };
      if (
        existingEntryIndex !== -1 &&
        (existingEntryIndex || existingEntryIndex === 0)
      ) {
        workingHoursCopy[existingEntryIndex!] = {
          ...newWorkingHour,
          id: workingHoursCopy[existingEntryIndex!]?.id,
        };
        shopSendInfoCopy.workingHours = workingHoursCopy;
      } else {
        shopSendInfoCopy.workingHours = [
          ...(shopSendInfoCopy.workingHours || []),
          newWorkingHour,
        ];
      }
    });
    setShopSendInfo(shopSendInfoCopy);
    setIsWorkHourModalOpen(false);

    if (!isNew) {
      updateWorkingHour(
        {
          weekDay: (selectedWorkingHour as TWorkingHour).weekDay!,
          startTime: workingHour?.startTime,
          endTime: workingHour?.endTime,
        },
        +(selectedWorkingHour as TWorkingHour).id!
      );
    } else {
      handleSaveWorkingHours(shopSendInfoCopy);
    }
  };

  const handleRemoveButton = async () => {
    const response = await deleteWorkingHour(
      (selectedWorkingHour as TWorkingHour).id!
    );
    if (response !== "error") {
      const shopSendInfoCopy = { ...shopSendInfo };
      shopSendInfoCopy.workingHours = shopSendInfoCopy?.workingHours?.filter(
        (workHour) => workHour?.weekDay != workingHour?.weekDay
      );
      setShopSendInfo({ ...shopSendInfoCopy });
      setIsWorkHourModalOpen(false);
    }
  };
  return (
    <StyledModal
      open={isWorkHourModalOpen}
      onOpenChange={handleModalToggle}
      dismissible={true}
    >
      <div className={styles["working-hour-modal"]}>
        <List
          list={[
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper-with-select-all"]}>
                    <div className={styles["helper"]}>{t("WeekDay")} *</div>
                    {isNew ? (
                      <Button
                        className={styles["select-all-button"]}
                        onClick={() => handleSelectAll(!isAllChecked)}
                        mode="plain"
                      >
                        {isAllChecked ? t("DeselectAll") : t("SelectAll")}
                      </Button>
                    ) : null}
                  </div>
                  <StyledSelectDiv>
                    <Select
                      mode="multiple"
                      options={weekDayOptions}
                      onChange={(e) => handleInputChange(e, "weekDays")}
                      value={workingHour?.weekDays}
                      className={styles["select"]}
                      disabled={!isNew}
                      placeholder={t("Select")}
                    />
                  </StyledSelectDiv>
                </div>
              ),
              type: "input",
            },
            {
              label: (
                <div
                  className={`${styles["input-with-label"]} ${styles["working-hours"]}`}
                >
                  <div className={styles["helper"]}>{t("StartTime")} *</div>
                  <TimePicker
                    onChange={(e) => handleInputChange(e, "startTime")}
                    value={
                      workingHour?.startTime
                        ? dayjs(workingHour?.startTime, "HH:mm")
                        : undefined
                    }
                    format="HH:mm"
                  />
                </div>
              ),
              type: "input",
            },
            {
              label: (
                <div
                  className={`${styles["input-with-label"]} ${styles["working-hours"]}`}
                >
                  <div className={styles["helper"]}>{t("EndTime")} *</div>

                  <TimePicker
                    onChange={(e) => handleInputChange(e, "endTime")}
                    value={
                      workingHour?.endTime
                        ? dayjs(workingHour?.endTime, "HH:mm")
                        : undefined
                    }
                    format="HH:mm"
                  />
                </div>
              ),
              type: "input",
            },
          ]}
        />
        <div
          className={styles["buttons"]}
          style={{
            gridTemplateColumns: isNew ? "1fr" : "1fr 1fr",
          }}
        >
          {!isNew ? (
            <Button
              onClick={handleRemoveButton}
              mode="filled"
              style={{ backgroundColor: "#92001E" }}
            >
              {t("Remove")}
            </Button>
          ) : null}
          <Button
            onClick={handleSaveWorkHour}
            mode="filled"
            disabled={isSaveDisabled}
          >
            {isNew ? t("Add") : t("Save")}
          </Button>
        </div>
      </div>
    </StyledModal>
  );
};

export default AddEditModal;
