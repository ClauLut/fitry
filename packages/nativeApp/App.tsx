/* eslint-disable prettier/prettier */
import { NavigationRouter } from '@monorepo/common/router/NavigationRouter';
import React, { useEffect, useState } from 'react';
import { Provider } from 'react-supabase';
import { supabase } from './supabaseClient';

const App = () => {
  const getUser = async () => {
    let { data: user, error } = await supabase
      .from('user')
      .select('*');
      return user;
  }
  

  return (
    <Provider value={supabase}>
      <NavigationRouter initialRouteName="SplashScreen"/>
    </Provider>
  );
};



export default App;
