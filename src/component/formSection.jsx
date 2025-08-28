import React, {useState, useEffect} from "react";
import MyButton from "./myButton";
import './formSection.css';

//Change your component function signature to receive a prop called onAddItem
function FormSection({onAddItem}) {
    const [itemName, setItemName] = useState('');
    const [selectedOption, setSelectedOption] = useState('');
    const tags = ['HTML', 'React', 'JavaScript', 'CSS'];
    const [selectedTags, setSelectedTags] = useState([]);

    const inputStyle = {
      width:'500px',
      padding: '5px 7px',
      backgroundColor: '#f0f0f0',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '16px'
    };

    const toggleTag = (tag) => {
    if(selectedTags.includes(tag)) {
        {/*If tag is already selected, remove it (unselect) */}
        setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
        {/*If tag not selected yet, add it to the array */}
        setSelectedTags([...selectedTags, tag]);   
    } 
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!itemName || !selectedOption) return;
        // Create a new item object
        const newItem = {
            itemName: itemName.trim(),
            selectedTags,
            selectedOption
        };
        onAddItem(newItem); // Call the function passed via props
        // Clear form fields after submission
        setItemName('');
        setSelectedTags([]);
        setSelectedOption('');
    };
    
    /*useEffect to log savedItems whenever it changes
    useEffect(() => {
        console.log('Saved Items updated:', savedItems);
    }, [savedItems]);  Runs every time savedItems changes
    */


  return (
    <section className="form-section">
      <h2 className="form-header">Add New Item</h2>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="itemName" className="form-label">
          Item Name
        </label>
        <input 
          id="itemName"
          type="text" 
          placeholder="Enter item name" 
          /*style={inputStyle}*/
          className="form-input" 
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          required
        />

        <fieldset className="tags-fieldset">
          <legend>Select Tags:</legend>
          {/*Tags Selection using MyButton component*/}
          <div className="tags-container">
            {/*.map() goes through each tag in the tags array.
              For each tag, it renders your reusable Mybutton component.
              selected tells the button if it should look “selected.”
              onClick tells the button what to do when clicked (call toggleTag).
              */}
            {tags.map(tag => (
              <MyButton 
                key={tag} 
                label={tag} 
                selected={selectedTags.includes(tag)} 
                onClick={() => toggleTag(tag)} 
              />
            ))}
          </div>
          <p className="selected-tags">
            Selected Tags: {selectedTags.length > 0 ? selectedTags.join(", ") : "None"}
          </p>
        </fieldset>

        {/*Selection using dropdown*/}
        <label htmlFor="statusSelect" className="form-label">
          Status
        </label>
        <select
          id="statusSelect"
          className="form-select"
          value={selectedOption} 
          onChange={(e) => setSelectedOption(e.target.value)}
          required
        >       
          <option value="" disabled>
            Select an option
          </option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <button type="submit" className="btn submit-btn">
          Submit
        </button>
      </form>
    </section>
  );
}
export default FormSection;