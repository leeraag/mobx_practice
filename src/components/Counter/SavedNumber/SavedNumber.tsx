import type { FC } from "react";
import { observer } from "mobx-react-lite";
import { Button, Card, Flex } from "antd";
import { counterStore } from "../../../store";

const SavedNumber: FC = observer(() => {
  const { savedCount, saveCount, removeSavedCount } = counterStore;

  return (
      <Card 
        title={"Результат: " + (savedCount ? savedCount : '')}
        hoverable
        style={{width: '50%'}}
      >
        <Flex gap="middle">
          <Button onClick={saveCount}>
            Добавить число
          </Button>
          <Button type="primary" onClick={removeSavedCount}>
            Очистить  число
          </Button>
        </Flex>
      </Card>
  );
});

export { SavedNumber };
