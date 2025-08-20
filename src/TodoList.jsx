import {
  useEffect,
  useState,
} from 'react';

export const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const fetchTodos = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await response.json();
      setTodos(data.sort((a, b) => b.id - a.id));
    };

    fetchTodos();
  }, []);

  function addTodo(newTodo) {
    const updatedTodos = [...todos, newTodo].sort((a, b) => b.id - a.id);
    setTodos(updatedTodos);
  }


  const handleComplete = (todo) => {
    const updatedTodos = todos.map(t =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updatedTodos);
  };

  function handleEdit(todo) {
    const newTitle = prompt("Edit todo title:", todo.title);
    if (newTitle) {
      const updatedTodos = todos.map(t =>
        t.id === todo.id ? { ...t, title: newTitle } : t
      );
      setTodos(updatedTodos);
    }
  }

  return (
    <>
      <input type='text' name='todo' value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button onClick={() => addTodo({ id: todos.length + 1, title: inputValue })} style={{ marginLeft: '8px' }}>Add</button>
      <ul className='todo-list'>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>id: {todo.id} title: {todo.title}</span>
            <div className='todo-opt'>
              <span>completed: {todo.completed ? 'yes' : 'no'}</span>
              <button className='complete-button' onClick={() => handleComplete(todo)}>
                {todo.completed ? 'undo' : 'complete'}
              </button>
              <button className='edit-button' onClick={() => handleEdit(todo)}>edit</button>
              <button className='delete-button' onClick={() => setTodos(todos.filter(t => t.id !== todo.id))}>delete</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};
