import React from "react";

export const TaskCardDeleteButton = ({
  taskCardList,
  setTaskCardsList,
  taskCard,
}) => {
  const handleDeleteButton = () => {
    // タスクカードを削除する
    setTaskCardsList(taskCardList.filter((e) => e.id !== taskCard.id));
  };
  return (
    <div>
      <button className="taskCardDeleteButton" onClick={handleDeleteButton}>
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

export default TaskCardDeleteButton;
