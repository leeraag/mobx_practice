import { makeAutoObservable } from "mobx";
import type { TPomodoroMode, TPomodoroStatus } from "../types";
import { makePersistable } from "mobx-persist-store";

interface IInitialState {
  mode: TPomodoroMode;
  status: TPomodoroStatus;
  timeLeft: number;
  workDuration: number;
  breakDuration: number;
};


const WORK_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

class PomodoroStore {
    pomodoro: IInitialState = {
        mode: 'work',
        status: 'idle',
        timeLeft: WORK_DURATION,
        workDuration: WORK_DURATION,
        breakDuration: BREAK_DURATION,
    };

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: 'PomodoroStore',
            properties: ['pomodoro'],
            storage: window.localStorage
        });
    };

    startTimer = () => {
        this.pomodoro.status = 'running';
    };

    pauseTimer = () => {
        this.pomodoro.status = 'paused';
    };

    resetTimer = () => {
        this.pomodoro.timeLeft = this.pomodoro.mode === 'work' ? this.pomodoro.workDuration : this.pomodoro.breakDuration;
        this.pomodoro.status = 'idle';
    };
    
    tickTimer = () => {
        if (this.pomodoro.status !== 'running' || this.pomodoro.timeLeft <= 0) return;

        const newTimeLeft = this.pomodoro.timeLeft - 1;

        if (newTimeLeft <= 0) {
            const nextMode = this.pomodoro.mode === 'work' ? 'break' : 'work';
            const duration = 
                nextMode === 'work' ? this.pomodoro.workDuration : this.pomodoro.breakDuration;
            
            this.pomodoro.mode = nextMode;
            this.pomodoro.timeLeft = duration;
            this.pomodoro.status = 'idle';

            return;
        };

        this.pomodoro.timeLeft = newTimeLeft;
    }
}

export default new PomodoroStore();