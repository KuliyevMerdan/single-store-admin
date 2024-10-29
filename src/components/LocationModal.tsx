import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import styled from "styled-components";
import { Button, Modal } from "@telegram-apps/telegram-ui";
import { getAddressFromCoordinates } from "../functions/getAddressFromCoordinates";
import { useGeneralStore } from "../store/generalStore";
import { useTranslation } from "react-i18next";
import styles from "../styles/locationModal.module.scss";
import { TLocation } from "../types/shop";
import { ModalHeader } from "@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader";
import { ModalClose } from "@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose";
import { FaTimes } from "react-icons/fa";
import { Divider, Spin } from "antd";
import { useShopStore } from "../store/shopStore";

const defaultIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
});

interface LocationModalProps {
  onSelectLocation: (location: TLocation, address: string) => void;
}

const StyledModal = styled(Modal)`
  height: 95vh;
  && {
    background-color: rgba(0, 0, 0, 0.4) !important;
    backdrop-filter: blur(50px);
    -webkit-backdrop-filter: blur(10px);
  }
  margin: 0 !important;
  & > div:first-child {
    height: 100%;
  }
`;

const LocationModal: React.FC<LocationModalProps> = ({ onSelectLocation }) => {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const shopSendInfo = useShopStore((state) => state.shopSendInfo);
  const { t } = useTranslation();
  const [address, setAddress] = useState<string>("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const isLocationModalOpen = useGeneralStore(
    (state) => state.isLocationModalOpen
  );
  const setIsLocationModalOpen = useGeneralStore(
    (state) => state.setIsLocationModalOpen
  );

  useEffect(() => {
    setPosition({
      lat: shopSendInfo?.location?.lat ?? 37.9601,
      lng: shopSendInfo?.location?.lng ?? 58.3261,
    });
    setAddress(shopSendInfo?.address ?? "");
  }, [shopSendInfo]);

  useEffect(() => {
    if (
      isLocationModalOpen &&
      !shopSendInfo?.location?.lat &&
      !shopSendInfo?.location?.lng
    ) {
      setIsGettingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPosition({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          fetchAddress(position.coords.latitude, position.coords.longitude);
          setIsGettingLocation(false);
        },
        (error) => {
          console.error("Geolocation error:", error);
          alert(t("GeolocationFailed"));
          setPosition({ lat: 37.9601, lng: 58.3261 });
          fetchAddress(37.9601, 58.3261);
          setIsGettingLocation(false);
        }
      );
    }
    //eslint-disable-next-line
  }, [isLocationModalOpen, shopSendInfo]);

  const fetchAddress = async (lat: number, lng: number) => {
    const fetchedAddress = await getAddressFromCoordinates(lat, lng);
    console.log("fetchedAddress", fetchedAddress);
    setAddress(fetchedAddress);
  };

  const LocationMarker = () => {
    const map = useMap();

    useEffect(() => {
      if (position) {
        map.setView([position.lat, position.lng], 13);
      }
      //eslint-disable-next-line
    }, [position, map]);

    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition({ lat, lng });
        fetchAddress(lat, lng);
      },
    });

    return position ? <Marker position={position} icon={defaultIcon} /> : null;
  };

  const handleConfirm = () => {
    if (position) {
      onSelectLocation({ lat: position.lat, lng: position.lng }, address);
    }
    handleModalToggle(false);
  };

  const handleModalToggle = (e: any) => {
    setIsLocationModalOpen(e);
  };

  return (
    <StyledModal
      open={isLocationModalOpen}
      onOpenChange={handleModalToggle}
      dismissible={true}
      header={
        <ModalHeader
          after={
            <ModalClose>
              <FaTimes style={{ color: "var(--tgui--plain_foreground)" }} />
            </ModalClose>
          }
        />
      }
    >
      <div className={styles["location-container"]}>
        <div>
          <MapContainer
            center={
              position ? [position.lat, position.lng] : [37.9601, 58.3261]
            }
            zoom={13}
            style={{ height: "60vh", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker />
          </MapContainer>
          <div>
            <Divider style={{ margin: 0 }} />
            <div className={styles["address"]}>
              {isGettingLocation ? (
                <div>
                  <Spin style={{ marginRight: "10px" }} />{" "}
                  {t("GettingLocation")}...
                </div>
              ) : (
                <div>{address || t("AddressNotAvailable")}</div>
              )}
            </div>
          </div>
        </div>
        <div className={styles["buttons"]}>
          <Button onClick={handleConfirm} mode="filled">
            {t("Select")}
          </Button>
        </div>
      </div>
    </StyledModal>
  );
};

export default LocationModal;
