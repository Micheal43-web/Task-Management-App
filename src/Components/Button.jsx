import { Plus } from "lucide-react";



function Button({title,icon,func}) {
  return(
    <>
      <button className="btn" onClick={func}>
        {icon}
        <span>{title}</span>
      </button>
    </>
  );
}


export default Button;