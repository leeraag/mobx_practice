import axios from "axios";
import { action, makeAutoObservable, reaction, when } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface ITodo {
    id: number;
    todo: string;
    completed: boolean;
    userId: number;
};

class TodosStore {
    todos: ITodo[] = [];
    isLoading = false;

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: 'TodosStore',
            properties: ['todos'],
            storage: window.localStorage 
        });

        reaction(
            () => this.todos.length, // watch after todos length, return walue to watch
            // run every time when value is changing 
            (newLength) => {
                console.log(`Количество задач изменилось: ${newLength}`);
                if (newLength > 0) {
                    console.log("Есть задачи");
                }
            }
        );
        // used to one-time code execution
        when(
            () => !this.isLoading && this.todos.length > 0,
            () => console.log("Todos успешно загружены")
        );
    }

    //  runInAction is used precision to processing asynchronous code
    // getAllTodos = () => {
    //     this.isLoading = true;
    //     axios
    //         .get('https://dummyjson.com/todos')
    //         .then(response => {
    //             // used to see state changes and update components
    //             runInAction(() => {
    //                 const todos = response.data.todos;
    //                 this.todos = todos;
    //             });
    //         })
    //         .catch(error => {
    //             console.log('error', error);
    //         })
    //         .finally(() => {
    //             runInAction(() => {
    //                 this.isLoading = false;
    //             });
    //         });
    // }

    // use action when method is fully asynchronous
    // and we need to look after all changes
    getAllTodos = action(async () => {
        this.isLoading = true;

        try {
            const response = await axios.get('https://dummyjson.com/todos');
            this.todos = response.data.todos;
        } catch (error) {
            console.log('error', error);
        } finally {
            this.isLoading = false;
        }
    });

    deleteTodo = action((id: number) => {
        const currentIndex = this.todos.findIndex((todo: ITodo) => todo.id === id);

        if (currentIndex !== -1) {
          this.todos.splice(currentIndex, 1);
        };
    });

    completeTodo = action((id: number) => {
        const currentTodo = this.todos.find((todo: { id: number; }) => todo.id === id);

        if (currentTodo) {
            currentTodo.completed = !currentTodo.completed
        };
    });

}

export default new TodosStore();