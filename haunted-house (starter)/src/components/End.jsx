import { customClass, imgPath } from "../util";

function End({ light }) {
  return (
    <div className={customClass(light)}>
      <img
        src={imgPath()}
        alt="ghost"
        style={{ width: "400px", height: "auto" }}
      />
    </div>
  );
}

export default End;
