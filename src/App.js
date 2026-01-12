import React, { useState } from 'react';
import './App.css';
// Import the welcome component to display student info from the CV
import Welcome from './Welcome';

/**
 * 1. COMPONENT-BASED ARCHITECTURE
 * This is a child component named 'TaskItem'.
 * It receives 'task' and 'onDelete' as PROPS from the parent component (App).
 */
const TaskItem = ({ task, onDelete }) => {
  return (
    <div className="task-item" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '10px', 
      borderBottom: '1px solid #ccc' 
    }}>
      {/* Rendering data received via PROPS */}
      <span>{task}</span>
      <button 
        onClick={onDelete} 
        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Delete
      </button>
    </div>
  );
};

function App() {
  /**
   * 2. STATE MANAGEMENT
   * 'tasks' holds the array of to-do items.
   * 'setTasks' is the function used to update this state.
   */
  const [tasks, setTasks] = useState([
    'Study React Virtual DOM', 
    'Prepare ASE Presentation', 
    'Upload project to GitHub'
  ]);

  /**
   * 3. CONTROLLED COMPONENTS (STATE)
   * 'inputValue' tracks what the user is typing in the input field.
   */
  const [inputValue, setInputValue] = useState('');

  // Function to add a new task to the STATE
  const addTask = () => {
    if (inputValue.trim() !== '') {
      // Updating state using the spread operator to maintain immutability
      setTasks([...tasks, inputValue]);
      setInputValue(''); // Resetting the input field state after adding
    }
  };

  // Function to remove a task from the STATE
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="App" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      
      {/* Passing personal data as PROPS to the Welcome component.
          This shows practical use of the student's background.
      */}
      <Welcome 
        name="Mohamed Rasem Hammami" 
        university="Elektronski fakultet Niš, Serbia" 
      /> 

      <header>
        <h1>Advanced Software Engineering</h1>
        <h3>Tutorial: React.js State & Components</h3>
      </header>

      <main>
        {/* Input section demonstrating real-time state updates */}
        <div className="input-container" style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="What needs to be done?"
            style={{ padding: '10px', width: '70%', marginRight: '10px' }}
          />
          <button onClick={addTask} style={{ padding: '10px 20px', cursor: 'pointer' }}>
            Add Task
          </button>
        </div>

        {/* 4. DYNAMIC RENDERING (MAPPING)
            Iterating through the tasks array state to render multiple TaskItem components.
        */}
        <div className="task-list" style={{ border: '1px solid #ddd', borderRadius: '8px' }}>
          {tasks.length === 0 ? (
            <p style={{ padding: '20px' }}>No tasks left. Good job!</p>
          ) : (
            tasks.map((task, index) => (
              <TaskItem 
                key={index} 
                task={task} 
                onDelete={() => deleteTask(index)} 
              />
            ))
          )}
        </div>
      </main>

      <footer style={{ marginTop: '40px', fontSize: '0.8em', color: '#666' }}>
        <p>© 2026 Advanced Software Engineering Tutorial - Mohamed Rasem Hammami</p>
      </footer>
    </div>
  );
}

export default App;