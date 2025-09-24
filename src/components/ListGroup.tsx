import { useState } from "react";

interface ListGroupProps {
  items: string[]; // Optional prop for items
  heading: string; // Optional prop for heading
  onSelectItem: (item: string) => void; // Optional callback for item selection
}

function ListGroup({ items, heading, onSelectItem }: ListGroupProps) {
  const [selecetedIndex, setSelectedIndex] = useState(0);
  return (
    <>
      <h1>{heading}</h1>

      {items.length === 0 && <p>No items found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              index === selecetedIndex
                ? "list-group-item active, active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }} // Update the selected index on click
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
