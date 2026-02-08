import { useState } from "react";
import Button from "./button";


interface Props {
  items: string[];
  heading: string;
  onSelectItem?: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const [playerInfo, setPlayerInfo] = useState<Record<string, string>>({});


  const [activeInput, setActiveInput] = useState<string | null>(null);

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No items found</p>}

      <ul className="list-group">
        {items.map((item, index) => (
          <li
            key={item}
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem?.(item);
            }}
          >
            <strong>{item}</strong>

          
            {playerInfo[item] && (
              <p className="mt-2">Info: {playerInfo[item]}</p>
            )}

            <Button
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                setActiveInput(activeInput === item ? null : item);
              }}
            >
              Info
            </Button>

            {/* Input field */}
            {activeInput === item && (
              <div className="mt-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter player info"
                  value={playerInfo[item] || ""}
                  onChange={(e) =>
                    setPlayerInfo({
                      ...playerInfo,
                      [item]: e.target.value,
                    })
                  }
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;

