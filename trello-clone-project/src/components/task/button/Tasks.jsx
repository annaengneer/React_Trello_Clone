import React from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import Task from "../Task";

const Tasks = ({ taskList, setTaskList }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    // タスクを並び替える
    const items = Array.from(taskList);
    const [removed] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, removed);

    setTaskList(items);
  };
  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="droppable">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {taskList.map((task, index) => (
              <Draggable
                key={task.id}
                draggableId={String(task.id)}
                index={index}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <Task
                      task={task}
                      taskList={taskList}
                      setTaskList={setTaskList}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default Tasks;
