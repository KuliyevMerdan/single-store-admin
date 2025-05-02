import React from "react"
import "./style.scss"
import { getTranslation } from "../../functions/getTranslation"
import { useTranslation } from "react-i18next"

type SegmentedControlProps = {
  items: any[]
  labelKey: string | number;
  valueKey?: any;
  selected?: number | null;
  onChange?: (item: any, index: number) => void
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  items,
  labelKey,
  valueKey,
  selected = null,
  onChange,
  ...props
}) => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)
  const { i18n } = useTranslation()

  const handleSelect = (item: any, index: number) => {
    onChange?.(item, index)
  }

  return (
    <div className="segmented-control-container">
      <div className={`segmented-control`} {...props}>
        <div ref={scrollContainerRef} className="segmented-scroll-container">
          <div className="segmented-items">
            {items.map((item, index) => (
              <button
                key={valueKey ? String(item[valueKey]) : index}
                onClick={() => handleSelect(item, index)}
                className={`segmented-item ${selected === item.id ? "active" : ""}`}
              >
                {getTranslation(item, String(labelKey), i18n.language)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
