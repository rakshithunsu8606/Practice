import React from 'react';
import Counter from './Container/Counter/Counter';
import { Provider } from 'react-redux';
import { Confstore } from './Store';
import UseMemo from './Example/UseMemo';
import UserCallback from './Example/UserCallback';
import UseRef from './Example/UseRef';

function App(props) {
  const store = Confstore()
  return (
    <Provider store={store}>
      {/* <Counter /> */}

      {/* <UseMemo /> */}

      {/* <UserCallback /> */}

      <UseRef />
    </Provider>
  );
}

export default App;