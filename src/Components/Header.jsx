import { Plus } from "lucide-react";
import Button from "./Button";
import { useState } from "react";




function Header({ onAddTask }) {
  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")

  function handleNewTask() {
    if (title != "" && date != "") {
      let newTask = {
        id: Date.now(),
        title: title,
        date: date
      }


      onAddTask(newTask);
      setDate("")
      setTitle("")
    }
    else {
      alert("The Inputs Is Empty")
    }
  }

  return (
    <>
      <div className="header">

        <h1>Your Tasks</h1>
        <span>Good morning, You Have 0 Pending Tasks</span>

        <div className="inputs">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <Button func={handleNewTask} title="Add New Task" icon={<Plus className="btnIcon" />} />
        </div>
      </div>
    </>
  );
}




export default Header;