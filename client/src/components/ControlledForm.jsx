import React, { useState } from 'react';

const ControlledForm = () => {
  const [name, setName] = useState('');
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Ім’я: ${name}, Погоджено: ${checked}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Введіть ім’я"
      />
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        Погоджуюсь
      </label>
      <button type="submit">Надіслати</button>
    </form>
  );
};

export default ControlledForm;