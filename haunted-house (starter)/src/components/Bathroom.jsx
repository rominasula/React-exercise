import Ghost from "./Ghost";

function Bathroom({ light, setLight }) {
  return (
    <div className={light.on ? "room on" : "room"}>
      <img
        src={`/images/bulb-${light.on ? "on" : "off"}.png`}
        alt="light bulb"
        className="bulb"
        onClick={() => {
          setLight({ ...light, on: !light.on });
          new Audio("/sounds/light-switch-sound.mp3").play();
          if (light.condition !== "good")
            setTimeout(
              () =>
                setLight((l) =>
                  l.condition === "bad" ? { ...light, on: false } : l
                ),
              Math.floor(Math.random() * 3000)
            );
        }}
      />
      Bathroom
      <Ghost light={light} />
    </div>
  );
}

export default Bathroom;
