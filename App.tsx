import * as React from 'react';
import {LogBox} from 'react-native';
import Root from './src/navigation/Root';
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from 'react-native-reanimated';
import AppProviders from './src/app/AppProviders';
import {useAppLifecycle} from './src/app/useAppLifecycle';

configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

LogBox.ignoreLogs(['new NativeEventEmitter']);
LogBox.ignoreAllLogs();

function App(): React.JSX.Element {
  useAppLifecycle();

  return (
    <AppProviders>
      <Root />
    </AppProviders>
  );
}

export default App;
