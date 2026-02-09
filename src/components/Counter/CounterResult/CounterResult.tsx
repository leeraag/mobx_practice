import type { FC } from "react";
import { observer } from "mobx-react-lite";
import { Button, Card, Flex } from "antd";
import { counterStore } from "../../../store";

const CounterResult: FC = observer(() => {
  const { count, increment, decrement } = counterStore;

  return (
    <Card 
      title={`Результат: ${count}`}
      hoverable
      style={{width: '50%'}}
    >
      <Flex gap="middle">
        <Button onClick={() => increment(3)}>increment</Button>
        <Button onClick={() => decrement(2)}>decrement</Button>
      </Flex>
    </Card>
  );
});

export { CounterResult };
