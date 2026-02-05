import { useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { Button, Flex, List, Spin, Typography } from 'antd';
import counterStore from './store/counter.store';
import { observer } from 'mobx-react-lite';
import './App.css';
import todosStore from './store/todos.store';


const { Title } = Typography;

const App = observer(() => {
  const { count, increment, decrement, total, savedCount, saveCount, removeSavedCount } = counterStore;
  const { todos, isLoading, getAllTodos } = todosStore;

  useEffect(() => {
    getAllTodos()
  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Flex gap="middle" vertical>
        <Title level={2}>Результат: {count}</Title>
        <Flex gap="middle" justify="center">
          <Button onClick={() => increment(3)}>increment</Button>
          <Button onClick={() => decrement(2)}>decrement</Button>
        </Flex>
        <Title level={2}>Сохраненное число: {savedCount}</Title>
        <Button block onClick={saveCount}>
          Добавить число
        </Button>
        <Button type="primary" block onClick={removeSavedCount}>
          Очистить  число
        </Button>
        <Title level={2}>Итоговое число: {total}</Title>
        {
          !isLoading ? (
            <List
              bordered
              dataSource={todos}
              renderItem={(todo) => (
                <List.Item>
                  <Typography.Text>{todo.todo} - {todo.completed ? "Выполнено" : "В процессе"}</Typography.Text>
                </List.Item>
              )}
            />
          ) : <Spin />
        }
      </Flex>
    </>
  )
});

export default App;
