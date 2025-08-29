import React from 'react';
import deleteIcon from '../assets/delete.png';

function Card({ title, items, onDelete, icon }) {
  return (
    <div className="card">
      <h3 className="card-title">
        <img src={icon} alt={`${title} icon`} className="card-icon" />
        {title}
      </h3>
      {items.length === 0 ? (
        <p>No {title} items yet.</p>
      ) : (
        <ul className="card-list">
          {items.map((item, index) => (
            <li key={index} className="card-list-item">
              <span className="item-name">{item.itemName}</span>
              
              <span className="item-tags">
                Tags:{' '}
                {item.selectedTags && item.selectedTags.length > 0 ? (
                  item.selectedTags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))
                ) : (
                  'No tags'
                )}
              </span>
              
              <button 
                className="delete-button" 
                onClick={() => onDelete(index, title)} 
                aria-label={`Delete ${item.itemName} from ${title}`}
                type="button"
              >
                <img src={deleteIcon} alt="" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Card;
