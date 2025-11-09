import 'react-native-gesture-handler';
import React, { Component } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Route from './app/navigation/Route';

export default class App extends Component {
    render() {
        return (
            <SafeAreaProvider>
              <Route/>
            </SafeAreaProvider>
        );
    }
};
