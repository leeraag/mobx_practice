import { ClockCircleOutlined, PlusSquareOutlined, ScheduleOutlined } from "@ant-design/icons";

export const NAVIGATION = [
    { 
        key: "/counter",
        label: "Counter",
        icon: <PlusSquareOutlined />,
    },
    { 
        key: "/todos",
        label: "Todos",
        icon: <ScheduleOutlined />, 
    },
    { 
        key: "/pomodoro",
        label: "Pomodoro",
        icon: <ClockCircleOutlined />, 
    },
];