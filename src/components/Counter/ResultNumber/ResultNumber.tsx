import type { FC } from "react";
import { observer } from "mobx-react-lite";
import { Card } from "antd";
import { counterStore } from "../../../store";

const ResultNumber: FC = observer(() => {
  const { total } = counterStore;

  return (
    <Card 
      title="Итоговое число: "
      hoverable
      style={{width: '50%'}}
    >
      {total}
    </Card>
  );
});

export { ResultNumber };
