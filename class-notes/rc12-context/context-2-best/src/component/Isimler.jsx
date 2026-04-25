
// import { useContext } from 'react'
import AnaUser from './AnaUser'
import { KullaniciContext, useOsman } from '../context/KullaniciProvider'


const Isimler = () => {
//! 1. yolla consuming
  //  const {users}=  useContext(KullaniciContext)
// console.log(users.slice(0, 4));
//!2.yolla consuming
   const{users}=      useOsman()
 
  return (
     <div>
     {/* API den gelen verilerin ilk 4 ünün isimlerini bastır */}
     {users.slice(0,4).map((a)=>(
      <div style={{textAlign:"center",background:"pink"}} key={a.id}>
        {a.login}
      </div>
     ))}

{/* buraya context ile gelen users a alt componente props la yollayabiliriz
        <AnaUser users={users}/> */}
<AnaUser/>
    </div>
  )
}

export default Isimler