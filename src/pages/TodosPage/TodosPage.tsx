import { type FC } from "react";
import { observer } from "mobx-react-lite";
import { Button, Card, Col, Flex, Row, Spin } from "antd";
import { CheckOutlined, CloseOutlined, DeleteOutlined } from "@ant-design/icons";
import { todosStore } from "../../store";

const TodosPage: FC = observer(() => {
    const { todos, isLoading, getAllTodos, deleteTodo, completeTodo } = todosStore;

    return (
        <Flex gap="middle" vertical>
            <Button onClick={() => getAllTodos()}>Get Todos</Button>
            <Row gutter={[16, 16]}>
                {
                    !isLoading ? (
                        todos.map((todo) => 
                            <Col span={8} key={todo.id}>
                                <Card 
                                    key={todo.id}
                                    title={todo.todo}
                                    variant="outlined"
                                    hoverable
                                    actions={[
                                        <Button
                                            type="text"
                                            onClick={() => completeTodo(todo.id)}
                                        >
                                            {todo.completed ? <CloseOutlined /> : <CheckOutlined /> }
                                        </Button>,
                                        <Button
                                            type="text"
                                            onClick={() => deleteTodo(todo.id)}
                                        >
                                            <DeleteOutlined />
                                        </Button>
                                    ]}
                                >
                                    {todo.completed ? "Выполнено" : "В процессе"}
                                </Card>
                            </Col>
                        )
                    ) : <Spin />
                }
            </Row>
        </Flex>
    )}
);

export { TodosPage };