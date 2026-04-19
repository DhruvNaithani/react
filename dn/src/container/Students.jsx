import React from 'react';


const Students = (props) => {
    console.log(props);
  return (
    <div className='container'>
      <h3>{props.user}</h3>
      <p>{props.course}</p>
      <p>{props.marks}</p>
    </div>
  );
}

export default Students;
