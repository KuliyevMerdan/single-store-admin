import { Input } from "antd";
import List from "../../components/List";
import containerVariants from "../../config/motionConstants";
import { useShopStore } from "../../store/shopStore";
import { motion } from 'framer-motion';
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ShopsList from "../../components/Shop/ShopsList";
import { SegmentedControl } from "../../components/SegmentedControl";

const Shops = () => {
  const { t } = useTranslation();
  const { keyword, statusId, setKeyword, setStatusId, shopStatuses, fetchShopStatuses, reset } = useShopStore();

  const [inputValue, setInputValue] = useState(keyword ?? "");

  useEffect(() => {
    fetchShopStatuses()
  }, [])

  useEffect(() => {
    return () => {
      reset();
    }
  }, [])

  useEffect(() => {
    const handler = setTimeout(() => {
      setKeyword(inputValue);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue, setKeyword]);

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial={"hidden"}
        animate={"visible"}
        exit={"exitOut"}
      >
        <List
          list={[
            {
              label: (
                <Input
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                  }}
                  placeholder={`${t("Search")}`}
                />
              ),
              type: "input",
            },
          ]}
          style={{ paddingBottom: 0 }}
        />
        <SegmentedControl
          items={[{ id: null, name: { en: t("AllShops") } }, ...shopStatuses ?? []]}
          labelKey="name"
          valueKey="id"
          onChange={(item) => {
            setStatusId(item.id);
          }}
          selected={statusId}
        />
        <div
          style={{ height: "calc(100vh - 130px)", overflow: "auto" }}
        >
          <ShopsList />
        </div>
      </motion.div>
    </>
  );
}

export default Shops;
