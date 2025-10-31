import { sound } from "../util";

function SmartBulb({ light, setLight }) {
  const playClick = () => new Audio("/sounds/light-switch-sound.mp3").play();

  let condition;
  if (light.condition === "good") condition = "off";
  else if (light.condition === "smart") condition = light.on ? "on" : "off";
  else condition = "broken";

  return (
    <img
      src={`/images/bulb-${condition}.png`}
      alt="smart bulb"
      className="bulb"
      onClick={() => {
        if (light.condition === "good") {
          setLight({ condition: "smart", on: true });
          playClick();
        } else if (light.condition === "smart") {
          const updated = { ...light, on: !light.on };
          setLight(updated);
          playClick();
          sound(updated);
        }
      }}
    />
  );
}

export default SmartBulb;
