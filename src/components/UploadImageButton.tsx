import React, { useRef } from "react";
import { MdOutlineAddAPhoto } from "react-icons/md";
import List from "./List";
import { useTranslation } from "react-i18next";
type TProps = {
  setState: any;
  state: any;
  buttonLabel: string;
};
function UploadImageButton(props: TProps) {
  const { state, setState, buttonLabel } = props;
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setState({
        ...state,
        image: { localImage: URL.createObjectURL(file), imageUpload: file },
      });
    }
  };

  const triggerImageUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <List
        list={[
          {
            icon: (
              <MdOutlineAddAPhoto
                style={{ color: "var(--ant-color-primary)" }}
              />
            ),
            label: (
              <div style={{ color: "var(--ant-color-primary)" }}>
                {t(
                  state?.image?.serverImage || state?.image?.localImage
                    ? `Change${buttonLabel}`
                    : `Upload${buttonLabel}`
                )}
              </div>
            ),
            action: triggerImageUpload,
          },
        ]}
      />
    </>
  );
}

export default UploadImageButton;
