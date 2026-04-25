import React from 'react'
import Home from "./components/Home";
import { createContext } from 'react';
import { useState } from 'react';
import data from "./data"
//! 1- context alanı create ettik

    export const StudentContext =  createContext()

const App = () => {

const [students, setStudents]=useState(data)

const changeColor=(newId,newRenk)=>{
  setStudents(
    students.map((i) => (i.id === newId ? { ...i, color: newRenk } : i))
  );
  // tamircinin içinde bir condition kullanılacaksa, (mesela id si tutanı değiştir, tutmazsa aynen kalsın gibi) && (shortcircuit) kullanamayız, ternary kullanmalıyız, çünkü && li yazımda, set tamirci değişikliği yapar, diğerlerini yok sayar
}



  return (
    //! 2- bütün projeye gönderilmek üzere ilk Home u, gönderilecek elemanlar ve Context sayfasıyla sarmallayalım (provide edelim)
    <StudentContext.Provider value={{students,changeColor}}>
      <Home />
    </StudentContext.Provider>
  );
}

export default App