import { Trash } from "lucide-react";
import Button from "./Button";



function Task({title,date,onDelete,task}) {
  return(
    <>
      <div className="task">
        <span>{title}</span>
        <span>{date}</span>
        <Button title="delete" icon={<Trash className="btnIcon"/>} func={() => onDelete(task.id)}/>
      </div>
    </>
  );
}


export default Task;