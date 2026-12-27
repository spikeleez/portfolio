import IconAction from "./IconAction";

interface ListItemActionsProps<Item> {
  items: Item[];
  index: number;
  itemName: string;
  onChange: (items: Item[]) => void;
}

export default function ListItemActions<Item>({
  items,
  index,
  itemName,
  onChange,
}: ListItemActionsProps<Item>) {
  const move = (offset: number) => {
    const reordered = [...items];
    const [item] = reordered.splice(index, 1);
    reordered.splice(index + offset, 0, item);
    onChange(reordered);
  };

  return (
    <div className="flex">
      <IconAction
        icon="chevron-down"
        iconClassName="rotate-180"
        label={`Mover ${itemName} para cima`}
        disabled={index === 0}
        onClick={() => move(-1)}
      />
      <IconAction
        icon="chevron-down"
        label={`Mover ${itemName} para baixo`}
        disabled={index === items.length - 1}
        onClick={() => move(1)}
      />
      <IconAction
        icon="delete"
        label={`Remover ${itemName}`}
        onClick={() => onChange(items.filter((_, position) => position !== index))}
      />
    </div>
  );
}
