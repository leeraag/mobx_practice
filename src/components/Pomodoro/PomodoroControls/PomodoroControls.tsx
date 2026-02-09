import type { FC } from "react";
import { observer } from "mobx-react-lite";
import { Button, Flex } from "antd";
import { PauseCircleOutlined, PlayCircleOutlined, UndoOutlined } from "@ant-design/icons";
import { pomodoroStore } from "../../../store";


const PomodoroControls: FC = observer(() => {
  const { pomodoro, startTimer, pauseTimer, resetTimer } = pomodoroStore;

  return (
    <Flex gap="small">
      {(pomodoro.status === 'idle' || pomodoro.status === 'paused') && (
        <Button size="large" onClick={startTimer}>
          <PlayCircleOutlined />
        </Button>
      )}

      {pomodoro.status === 'running' && (
        <Button size="large" onClick={pauseTimer}>
          <PauseCircleOutlined />
        </Button>
      )}

      {(pomodoro.status === 'running' || pomodoro.status === 'paused') && (
        <Button size="large" onClick={resetTimer}>
          <UndoOutlined />
        </Button>
      )}
    </Flex>
  );
});

export { PomodoroControls };
