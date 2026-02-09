import type { FC } from "react";
import { observer } from "mobx-react-lite";
import { Progress } from "antd";
import { pomodoroStore } from "../../../store";

const PomodoroTimer: FC = observer(() => {
  const { pomodoro } = pomodoroStore;
  const mode = pomodoro.mode;
  const timeLeft = pomodoro.timeLeft;
  const workDuration = pomodoro.workDuration;
  const breakDuration = pomodoro.breakDuration;
  const totalDuration = mode === 'work' ? workDuration : breakDuration;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;
  const showProgress = 100 - progress;
  const minutesLeft = Math.floor(timeLeft / 60);
  const secondsLeft = timeLeft - minutesLeft * 60;

  return (
    <Progress 
      type="circle"
      size={250}
      percent={showProgress}
      format={() => `${minutesLeft} : ${secondsLeft < 10 ? '0' + secondsLeft : secondsLeft}`}
    />
  );
});

export { PomodoroTimer };
