import { useEffect, type FC } from 'react';
import { observer } from 'mobx-react-lite';
import { Flex } from 'antd';
import { PomodoroControls, PomodoroMode, PomodoroTimer } from '../../components';
import { pomodoroStore } from '../../store';

const PomodoroPage: FC = observer(() => {
  const { pomodoro, tickTimer } = pomodoroStore;
  const status = pomodoro.status;

  useEffect(() => {
    if (status !== 'running') {
      return;
    }
    
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);


  return (
    <Flex vertical gap="middle" align="center">
      <h1>Pomodoro Timer</h1>
      <PomodoroTimer />
      <PomodoroMode />
      <PomodoroControls />
    </Flex>
  );
});

export { PomodoroPage };