/**
 * @format
 * Entry point — delegates to the root App component in src/app/App.tsx.
 */

import { AppRegistry } from 'react-native';
import App from './src/app/App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
