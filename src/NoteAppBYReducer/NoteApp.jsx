import React from "react";
import AppName from "./AppName";
import AddTaskFrame from "./AddTaskFrame";
import TaskContainer from "./TaskContainer";
import MyStore from "./MyStore";

const NoteApp = () => {
  return (
    <MyStore>
      <div className="container">
        <div className="row ">
          <div className="col-md-6 mx-auto">
            <AppName />
            <AddTaskFrame />
            <TaskContainer />
          </div>
        </div>
      </div>
    </MyStore>
  );
};

export default NoteApp;
