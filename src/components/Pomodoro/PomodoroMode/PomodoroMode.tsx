import type { FC } from "react";
import { Steps } from "antd";
import { pomodoroStore } from "../../../store";

type TStepItem = {
  title: string;
  status: 'wait' | 'process';
};

const PomodoroMode: FC = () => {
  const { pomodoro } = pomodoroStore;
  const mode = pomodoro.mode;

  const items: TStepItem[] = [
    {
      title: 'Work',
      status:  mode === 'break' ? 'wait' : 'process',
    },
    {
      title: 'Break',
      status:  mode === 'work' ? 'wait' : 'process',
    },
  ];

  const currentStep = mode === 'work' ? 0 : 1;

  return (
    <Steps type="dot" current={currentStep} items={items} style={{width: '50%'}} />
  );
};

export { PomodoroMode };
