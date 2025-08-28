import React from "react";
import Card from "./card";
import directHitIcon from '../assets/direct-hit.png';
import fireIcon from '../assets/fire.png';
import glowingStarIcon from '../assets/glowing-star.png';

function ListSection({ todoItems, inProgressItems, doneItems, onDelete }) {
  return (
    <section className="list-section-wrapper">
      <h2>List Section</h2>
      <div className="list-section">
        <Card 
            title="To Do" 
            items={todoItems}
            onDelete={onDelete} 
            icon={directHitIcon}
        />
        <Card 
            title="In Progress" 
            items={inProgressItems}
            onDelete={onDelete} 
            icon={fireIcon}
        />
        <Card 
            title="Done" 
            items={doneItems}
            onDelete={onDelete} 
            icon={glowingStarIcon}
        />
      </div>
    </section>
  );
}
export default ListSection;