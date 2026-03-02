
import React from 'react';
import {
  StatusBar,
} from 'react-native';
import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import Home from './components/routes/Home';
import SettingsRoute from './components/routes/Settings';
import useAppColor from './themed/appColor';
import CameraPage from './components/routes/Camera';
import storage from './shared/storage';
import { APP_COLOR_MODE_KEY } from './assets/constants';
import { useAppDispatch } from './shared/hooks';
import { setAppColorMode } from './shared/rdx-slice';
import InputRoute from './components/routes/InputRoute';

const Stack = createStackNavigator();

function App(): React.JSX.Element {
  const appColor = useAppColor();
  const dispatch = useAppDispatch();


  const handleSetColorMode = React.useCallback(() => {
    storage.save({key: APP_COLOR_MODE_KEY, data: 'dark'})
      .then(() => dispatch(setAppColorMode('dark')))
      .catch(() => dispatch(setAppColorMode('dark')))
  }, [])

  React.useLayoutEffect(() => {
    handleSetColorMode()
  }, [])

  return (
    <>
      <StatusBar
        barStyle={'light-content'}
        backgroundColor={appColor.main_bg}
      />

    <Stack.Navigator>
      <Stack.Screen name="Home" options={{headerShown: false}} component={Home} />
      <Stack.Screen name="Settings" 
        options={{
          presentation: 'modal',
          headerLeft: () => null,
          headerStyle: {
            backgroundColor: appColor.page_modal_bg
          },
          headerShadowVisible: false,
          headerTitle: 'Settings',
          headerTitleStyle: {
            color: appColor.bold_text,
            fontWeight: '700'
          }
          
        }} 
        component={SettingsRoute} />
      <Stack.Screen name="Camera" 
        options={{presentation: 'card', 
        cardStyle: {
          height: "50%"
        },
        headerShown: false,
        gestureDirection: "vertical",
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS
      }} 
        component={CameraPage} />
      <Stack.Screen name="InputRoute" component={InputRoute} 
        options={{
          headerShown: false,
          presentation: 'modal'
        }}
      />
    </Stack.Navigator>
    </>
  );
}


export default App;
