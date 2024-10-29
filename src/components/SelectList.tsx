import { useEffect, useMemo, useState } from "react";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { Divider, Input, Radio, Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
import listStyles from "../styles/list.module.scss";
import { TItem } from "../types/general";
import Loader from "./Loader";
import List from "./List";
import ListItem from "./List/ListItem";
import { FaTimes } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { primaryColor } from "../config/themeConstants";
type DataType = Record<string, any>;

type TProps<T> = {
  itemsData: TItem<T[]> & { hasMore?: boolean };
  loadItems: (offset: number, searchValue: string) => void;
  handleItemSelectProps: (item: T) => void;
  selectedValue?: string;
  handleClose?: () => void;
};

function SelectList<T extends DataType>(props: TProps<T>) {
  const {
    itemsData,
    loadItems,
    handleItemSelectProps,
    selectedValue,
    handleClose,
  } = props;
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState(searchValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue]);

  useEffect(() => {
    loadItems(0, debouncedSearchValue);

    //eslint-disable-next-line
  }, [debouncedSearchValue]);

  const loadMoreItems = () => {
    const offset = itemsData?.data?.length || 0;
    loadItems(offset, searchValue);
  };

  const handleItemSelect = (category: T) => {
    handleItemSelectProps(category);
  };

  const itemsDataList = useMemo(() => {
    return itemsData?.data?.map((item: T) => {
      return {
        label: item.name,
        value: item?.id,
        action: () => handleItemSelect(item),
      };
    });

    //eslint-disable-next-line
  }, [itemsData]);

  return itemsData?.isLoading ? (
    <Loader />
  ) : (
    <>
      <List
        list={[
          {
            label: (
              <div style={{ display: "flex", alignItems: "center" }}>
                <Input
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={`${t("Search")}`}
                />
                <FaTimes onClick={handleClose} />
              </div>
            ),

            type: "input",
          },
          {
            icon: <IoMdAddCircle style={{ color: primaryColor }} />,
            label: (
              <div style={{ color: primaryColor }}>{t("AddCategory")}</div>
            ),
            action: () => {
              navigate(`/categories/new`);
              localStorage.setItem("fromCategorySelect", "true");
            },
          },
        ]}
        style={{ paddingBottom: 0 }}
      />
      <div
        id="scroll-div"
        style={{ height: "calc(100vh - 124px)", overflow: "auto" }}
      >
        <InfiniteScroll
          dataLength={itemsData?.data?.length || 0}
          next={loadMoreItems}
          hasMore={itemsData.hasMore!}
          loader={
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "10px",
                width: "100%",
              }}
            >
              <Spin />
            </div>
          }
          scrollableTarget="scroll-div"
          style={{ background: "var(--ant-color-surface)" }}
          endMessage={
            <div
              style={{
                textAlign: "center",
                opacity: 0.2,
                fontSize: "12px",
                padding: "5px 0",
              }}
            >
              {t("ThatsAll")}
            </div>
          }
        >
          <div
            className={listStyles["list-container"]}
            style={{ padding: "0 16px" }}
          >
            {itemsDataList?.map((item, index) => (
              <Radio
                value={item}
                key={item?.label}
                checked={selectedValue == item?.value}
              >
                <ListItem item={item} />
                {index !== itemsDataList?.length - 1 && (
                  <Divider style={{ margin: 0 }} />
                )}
              </Radio>
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </>
  );
}

export default SelectList;
