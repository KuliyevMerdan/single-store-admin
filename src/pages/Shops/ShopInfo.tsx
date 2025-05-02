import dayjs from "dayjs"
import { imageUrl } from "../../api"
import Image from "../../components/Image/Image"
import "./ShopInfo.scss"
import { useTranslation } from "react-i18next"
import isBetween from 'dayjs/plugin/isBetween';
import { TShopStatus, TWorkingHour } from "../../types/shop"
import { FaRegClock, FaArrowRight } from "react-icons/fa6";
import WebApp from "mk-start-sdk"
import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { Button, Divider } from "@telegram-apps/telegram-ui"
import { getTranslation } from "../../functions/getTranslation"
import { useParams } from "react-router-dom"
import useShops from "../../hooks/useShops"
import Loader from "../../components/Loader"
import { useEffect, useState } from "react"
import StatusModal from "../Shop/Status"
import { message } from "antd"
import { useShopStore } from "../../store/shopStore"


dayjs.extend(isBetween);

export default function ShopInfo() {
  const { t, i18n } = useTranslation();
  const [statusModal, setStatusModal] = useState(false);
  const { shopStatuses, fetchShopStatuses } = useShopStore()
  const { shopId } = useParams<{ shopId: string }>();
  const { shop, isSuccess, updateShopStatusMn } = useShops(Number(shopId));
  const isShopOpen = () => {
    const currentDay = dayjs().day();
    const currentTime = dayjs(); 

    const todayHours: any = shop?.workingHours?.find((hour: TWorkingHour) => hour.weekDay === currentDay);
    if (todayHours) {
      const start = dayjs().set('hour', todayHours.startTime.split(':')[0]).set('minute', todayHours.startTime.split(':')[1]);
      const end = dayjs().set('hour', todayHours.endTime.split(':')[0]).set('minute', todayHours.endTime.split(':')[1]);
      
      return currentTime.isBetween(start, end, 'minute', '[)');
    }
    return false;
  };

  useEffect(() => {
    fetchShopStatuses();
  }, [])

  const todayHours = () => {
    const currentDay = dayjs().day();
    const todayHours: any = shop?.workingHours?.find((hour: any) => hour.weekday === currentDay);
    if(todayHours) {
      return `${todayHours.startTime} - ${todayHours.endTime}`;
    }
    return null;
  }

  const handleStatusChange = (status: TShopStatus) => {
      WebApp.showConfirm(t('AreYouSure'), (confirmed) => {
        if (confirmed) {
          console.log(status);
          updateShopStatusMn({
            shopId: shop.id,
            status: status,
            cb: () => {
              message.success(t("StatusUpdated"));
              setStatusModal(false);
            }
          });
        }
      })
    }

  const Location = () => {
    return(
      <>
      {
        (shop?.location?.lat && shop?.location?.lng) ? 
        (<div 
            className="flex items-start space-x-3 cursor-pointer mt-4" 
            onClick={() => {
                WebApp.openLink(`https://maps.google.com/?q=${shop?.location?.lat},${shop?.location?.lng}`)
            }}
        >
          <FiMapPin className="w-5 h-5 mt-0.5 text-gray-600" />
          <div>
            <h2 className="font-semibold">{t('LocationButton')}<FaArrowRight className="inline ml-1 w-4" /></h2>
            <p className="text-sm text-gray-600">{shop?.address}</p>
          </div>
        </div>) : 
        (<div className="flex items-start space-x-3 cursor-pointer mt-4">
          <FiMapPin className="w-5 h-5 mt-0.5 text-gray-600" />
          <div>
            <h2 className="font-semibold">{t('LocationButton')}<FiArrowUpRight className="inline ml-1 w-4" /></h2>
            <p className="text-sm text-gray-600">{shop?.address}</p>
          </div>
        </div>)
      }
      </>
    )
  }
  
  if(isSuccess) {
    return (
      <>
      <div className="shop-page">
        {/* Header with Shop Image */}
        <div className="shop-header">
          <div className={"imageWrapper"}>
            {(shop?.imageUrl === '' || shop?.imageUrl === null || shop?.imageUrl === undefined) ? (
              <div className={"placeholder"}>
                <img
                  src={`/default_tm.png`}
                  alt={shop?.shopName}
                  loading="lazy"
                />
              </div>
            ) : (
              <Image
                src={`${imageUrl}/${shop?.imageUrl}`}
                alt={shop?.shopName!}
                fill={true}
              />
            )}
          </div>
          <div className="shop-header-overlay">
            <div className="shop-header-content">
              <h1 className="shop-name">{shop?.shopName}</h1>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="shop-content-wrapper">
          <div className="shop-content">
            {/* Description Section */}
            <section className="content-section">
              <p className="section-title text-lg">{shop?.description}</p>
            </section>
            <section>
              <div className="flex items-start space-x-3 mt-4">
                <FaRegClock className="w-5 h-5 mt-0.5 text-gray-600" />
                <div>
                    <h2 className="font-semibold mb-2">
                      {t('WorkDays')}
                      <span className={`ml-4 font-normal ${isShopOpen() ? 'text-green-500' : 'text-red-500'}`}>
                          {isShopOpen() ? `${t('ShopOpen')}`: `${t('ShopClosed')}`}
                      </span>
                    </h2>
                    {
                      (shop?.workingHours?.length === 7) ? 
                      (
                        <p
                          className="text-sm text-gray-600"
                        >{t('WithoutOff')}: {todayHours()}</p>
                      ) :
                      (shop?.workingHours?.map((day: TWorkingHour) => {
                        return(
                          <p className="text-sm text-gray-600">{t(`WeekDays.${day.weekDay}`)}: {day.startTime} - {day.endTime}</p>
                        )
                      }))
                    }
                </div>
              </div>
            </section>
            <section>
              {
                shop?.address ? 
                  <>
                    <Divider className="my-4" />
                    <Location /> 
                  </>
                : null
              }
            </section>
            {
              shop?.status &&
              <section>
                <Button
                  stretched
                  mode="bezeled"
                  className="mt-6"
                  size="l"
                  onClick={() => setStatusModal(true)}
                >
                  {getTranslation(shop?.status, "name", i18n.language)}
                </Button>
              </section>
            }
          </div>
        </div>
      </div>
      <StatusModal
        label={false}
        isOpen={statusModal}
        setIsOpen={setStatusModal}
        active={shop?.status?.id}
        statuses={shopStatuses ?? []}
        onChange={handleStatusChange}
      />
      </>
    )
  }

  return (
    <Loader />
  )
}
