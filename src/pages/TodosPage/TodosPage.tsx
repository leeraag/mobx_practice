import { useEffect, type FC } from "react";
import { observer } from "mobx-react-lite";
import { Card, Checkbox, Flex, Spin } from "antd";
import { todosStore } from "../../store";

const TodosPage: FC = observer(() => {
    const { todos, isLoading, getAllTodos } = todosStore;

    useEffect(() => {
        getAllTodos()
    }, []);
    return (
        <Flex 
            gap="middle" 
            vertical
        >
            {
                !isLoading ? (
                    todos.map((todo) => 
                        <Card 
                            key={todo.id}
                            title={todo.todo}
                            variant="outlined"
                            hoverable
                        >
                            <Checkbox checked={todo.completed}>
                                {todo.completed ? "Выполнено" : "В процессе"}
                            </Checkbox>
                        </Card>
                    )
                ) : <Spin />
            }
        </Flex>
)}
);

export { TodosPage };