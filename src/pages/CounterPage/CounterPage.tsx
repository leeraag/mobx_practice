import type { FC } from "react";
import { CounterResult, Logos, ResultNumber, SavedNumber } from "../../components";
import { Flex } from "antd";

const CounterPage: FC = () => (
    <Flex gap="small" vertical>
        <Logos />
        <CounterResult />
        <SavedNumber />
        <ResultNumber />
    </Flex>
);

export { CounterPage };