import { useState,useEffect } from 'react'
import './App.css'
import FormSection from './component/formSection'
import ListSection from './component/listSection'
import Header from './component/header'
import GeolocationAPI from './component/geoLocationAPI'

//This is the root component of your app, managing the main state 
// and passing data and functions down to child components.
function App() {
  const oldValue = localStorage.getItem('Task');
  const parsed= oldValue ? JSON.parse(oldValue) : [[], [], []];
  const [todoItems, setTodoItems] = useState(parsed[0]);
  const [inProgressItems, setInProgressItems] = useState(parsed[1]);
  const [doneItems, setDoneItems] = useState(parsed[2]);
  const [darkMode, setDarkMode]  = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    // Implement your logout logic here
    console.log("Logout clicked");
    alert("Logout.");
  };

  const handleAddItem = (item) => {
    if(item.selectedOption === 'To Do') {
      setTodoItems([...todoItems, item]);
    } else if(item.selectedOption === 'In Progress') {
      setInProgressItems([...inProgressItems, item]);
    } else if(item.selectedOption === 'Done') {
      setDoneItems([...doneItems, item]);
    }
  };
  useEffect(() => {
    localStorage.setItem('Task', JSON.stringify([todoItems, inProgressItems, doneItems]));
  }, [todoItems, inProgressItems, doneItems]); //what to do,when to do(optional)

  const handleDelete = (index, category) => {
  console.log("Deleting item at index", index, "from", category); // ✅ Debug log

  if (category === "To Do") {
    setTodoItems(prev => prev.filter((_, i) => i !== index));
  } else if (category === "In Progress") {
    setInProgressItems(prev => prev.filter((_, i) => i !== index));
  } else if (category === "Done") {
    setDoneItems(prev => prev.filter((_, i) => i !== index));
  } else {
    console.warn("Unknown category:", category); // ❗ Catch issues
  }
};



  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Header 
        onToggleDarkMode={toggleDarkMode}
        onLogout={handleLogout}
      />
      <main>
    <div className="container">
      <div className='app-container'>
        <FormSection 
          onAddItem={handleAddItem}
        />
        <ListSection 
          todoItems={todoItems}
          inProgressItems={inProgressItems}
          doneItems={doneItems}
          onDelete={handleDelete}
        />
        <GeolocationAPI />
        
      </div>
    </div>
      </main>
      <footer>
        <p>&copy; 2025 Muhammed Ibrahim H M. Motilal Oswal.</p>
      </footer>
    </div>
  );
}

export default App
