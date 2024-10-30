import { useShopStaticStore, useShopStore } from "../../../store/shopStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import styles from "../../../styles/workingHours.module.scss";
import List from "../../../components/List";
import { TWorkingHour } from "../../../types/shop";
import { weekDayDetector } from "../../../functions/weekDayDetector";
import AddEditModal from "./AddEditModal";
import { MdOutlineAddCircleOutline } from "react-icons/md";

const WorkingHours = () => {
  const { shopSendInfo, setShopSendInfo } = useShopStore();
  const { t } = useTranslation();
  const shopData = useShopStaticStore((state) => state.shopData);
  const [selectedWorkingHour, setSelectedWorkingHour] = useState<
    TWorkingHour | string
  >("");
  const setIsWorkHourModalOpen = useShopStore(
    (state) => state.setIsWorkHourModalOpen
  );

  useEffect(() => {
    setShopSendInfo(shopData?.data);

    //eslint-disable-next-line
  }, []);

  const handleWorkHourSelect = (workHour: TWorkingHour | string) => {
    setSelectedWorkingHour(workHour);
    setIsWorkHourModalOpen(true);
  };

  const workingHoursList = shopSendInfo.workingHours?.length
    ? [...shopSendInfo.workingHours]
        ?.sort((a, b) => {
          if (a.weekDay === 0) return 1;
          if (b.weekDay === 0) return -1;
          return a.weekDay! - b.weekDay!;
        })
        ?.map((workHour: TWorkingHour) => {
          return {
            label: `${weekDayDetector(Number(workHour.weekDay)!)}`,
            actionIcon: workHour?.startTime
              ? `${workHour?.startTime} - ${workHour?.endTime}`
              : t("NotWorking"),
            action: () => handleWorkHourSelect(workHour),
          };
        })
    : [];

  return (
    <div className={styles["working-hours-container"]}>
      <List
        list={
          workingHoursList?.length !== 7
            ? [
                ...workingHoursList,
                {
                  label: (
                    <div style={{ color: "var(--ant-color-primary)" }}>
                      {t("AddWorkingHour")}
                    </div>
                  ),
                  icon: (
                    <MdOutlineAddCircleOutline
                      style={{
                        color: "var(--ant-color-primary)",
                        fontSize: "24px",
                      }}
                    />
                  ),
                  action: () => handleWorkHourSelect("new"),
                },
              ]
            : workingHoursList
        }
        style={{ marginTop: "16px" }}
      />
      <AddEditModal selectedWorkingHour={selectedWorkingHour} />
    </div>
  );
};

export default WorkingHours;
