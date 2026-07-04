import { registerRootComponent } from 'expo';
import {
  registerWidgetConfigurationScreen,
  registerWidgetTaskHandler,
} from 'react-native-android-widget';

import App from './App';
import { ConfigurationScreen } from './src/screens/ConfigurationScreen';
import { widgetTaskHandler } from './src/widgets/widget-task-handler';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately.
registerRootComponent(App);

// Registers the headless handler that the OS calls to render the home-screen widget.
registerWidgetTaskHandler(widgetTaskHandler);

// Registers the screen shown when a widget is placed or reconfigured.
registerWidgetConfigurationScreen(ConfigurationScreen);
