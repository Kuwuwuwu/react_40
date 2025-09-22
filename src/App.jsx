import React from 'react';
import ControlledForm from './components/ControlledForm';
import UncontrolledForm from './components/UncontrolledForm';
import DataFetcher from './components/DataFetcher';
import Users from './Users';


function App() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Контрольована форма</h2>
      <ControlledForm />

      <h2>Неконтрольована форма</h2>
      <UncontrolledForm />

      <h2>Запит до сервера</h2>
      <DataFetcher />
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Мій React + Vite сайт</h1>
      <Users />
    </div>
  );
}


export default App;
