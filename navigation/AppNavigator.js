import { NavigationContainer , DefaultTheme} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import Standings from '../screens/Standings';
import Circuits from '../screens/Circuits';
import Grid from '../screens/Grid';
import DriverDetail from '../screens/DriverDetail';
import { Image } from 'react-native';
import Feather from '@react-native-vector-icons/feather';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // header üst stack tarafından verilecek
        tabBarStyle: { backgroundColor: '#1a1a1a' },
        tabBarActiveTintColor: '#E10600',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
          <Feather name="home" size={24} color={color} />          ),
        }}
      />

      <Tab.Screen
        name="Standings"
        component={Standings}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="sports-score" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Circuits"
        component={Circuits}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="track-changes" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Grid"
        component={Grid}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#121212',
  },
}; 


export default function AppNavigator() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a1a' },
          headerTintColor: '#E10600',

          // LOGO ARTIK BURADA
          headerTitle: () => (
            <Image
              source={require('../images/f1-logo.png')}
              style={{
                height: 80,
                marginTop: -15,
                marginLeft: -250,
                resizeMode: 'contain',
              }}
            />
          ),

          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} />

        <Stack.Screen
          name="DriverDetail"
          component={DriverDetail}
          options={{
            headerBackTitleVisible: false,
            headerTintColor: '#E10600',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
