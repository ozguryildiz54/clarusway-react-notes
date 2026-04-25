import React from 'react'
import okLogo from "../../assets/ok.png";
import deleteLogo from "../../assets/delete.png";
import { useDispatch } from 'react-redux';
import { sil } from '../../redux/actions/todoActions';
const TodoItem = ({a}) => {

  console.log(a);
  const heygarson=useDispatch()


  return (
    <div
     style={{
      background:a.completed ? "lightgray":"orange",
      textDecoration:a.completed ? "line-through":"none"
     }}
      className="todo-list"
    >
      <h2 className="todoText">{a.task} </h2>
      <div>
        <span>
          <img
            src={okLogo}
            className="ok-logo"
            alt="ok logo"
       

      //  değiştir fonk id ile garsona söyle
          />
        </span>
        <span>
          <img
            src={deleteLogo}
            className="delete-logo"
            alt="delete logo"
          //  sil fonk

onClick={()=>heygarson(sil(a))}
          />
        </span>
      </div>
    </div>
  );
}

export default TodoItem