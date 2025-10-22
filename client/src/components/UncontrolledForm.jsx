import React, { useRef } from 'react';

const UncontrolledForm = () => {
  const nameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Ім’я: ${nameRef.current.value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={nameRef} placeholder="Введіть ім’я" />
      <button type="submit">Надіслати</button>
    </form>
  );
};

export default UncontrolledForm;