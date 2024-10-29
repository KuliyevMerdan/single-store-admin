import { Spin } from "antd";

function Loader({ height = "300px" }) {
  return (
    <div
      style={{
        height,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Spin />
    </div>
  );
}

export default Loader;
