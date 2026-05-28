import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import axios from 'axios';

const RemoteScreen = () => {
  const [tvIp, setTvIp] = useState('');
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const connectTV = async () => {
    if (!tvIp.trim()) {
      Alert.alert('Error', 'Please enter TV IP address');
      return;
    }

    setLoading(true);
    try {
      await axios.get(`http://${tvIp}:6000/remote`, { timeout: 3000 });
      setConnected(true);
      Alert.alert('Success', 'Connected to TV!');
    } catch (error) {
      Alert.alert('Connection Error', 'Could not connect to TV. Make sure the IP is correct and TV is on.');
    }
    setLoading(false);
  };

  const sendKey = async (key: string) => {
    if (!connected) {
      Alert.alert('Not Connected', 'Please connect to TV first');
      return;
    }

    try {
      await axios.post(`http://${tvIp}:6000/remote`, { key }, { timeout: 3000 });
      console.log(`Sent key: ${key}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to send command to TV');
    }
  };

  const disconnect = () => {
    setConnected(false);
    setTvIp('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.connectionSection}>
        <Text style={styles.title}>TV Remote Control</Text>

        <TextInput
          style={[styles.input, !connected && styles.inputEnabled]}
          placeholder="Enter TV IP Address (e.g., 192.168.1.100)"
          placeholderTextColor="#999"
          value={tvIp}
          onChangeText={setTvIp}
          editable={!connected}
          keyboardType="decimal-pad"
        />

        {!connected ? (
          <TouchableOpacity
            style={[styles.connectButton, loading && styles.buttonDisabled]}
            onPress={connectTV}
            disabled={loading}
          >
            <Text style={styles.buttonText}>{loading ? 'Connecting...' : 'Connect to TV'}</Text>
          </TouchableOpacity>
        ) : (
          <>
            <View style={styles.connectedStatus}>
              <Text style={styles.connectedText}>✓ Connected to {tvIp}</Text>
            </View>
            <TouchableOpacity style={styles.disconnectButton} onPress={disconnect}>
              <Text style={styles.buttonText}>Disconnect</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {connected && (
        <>
          <View style={styles.padSection}>
            <Text style={styles.sectionTitle}>Navigation</Text>
            <View style={styles.dPad}>
              <View style={styles.dPadEmpty} />
              <TouchableOpacity style={styles.remoteButton} onPress={() => sendKey('UP')}>
                <Text style={styles.buttonLabel}>↑</Text>
              </TouchableOpacity>
              <View style={styles.dPadEmpty} />

              <TouchableOpacity style={styles.remoteButton} onPress={() => sendKey('LEFT')}>
                <Text style={styles.buttonLabel}>←</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.remoteButton, styles.okButton]} onPress={() => sendKey('OK')}>
                <Text style={styles.okButtonLabel}>OK</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.remoteButton} onPress={() => sendKey('RIGHT')}>
                <Text style={styles.buttonLabel}>→</Text>
              </TouchableOpacity>

              <View style={styles.dPadEmpty} />
              <TouchableOpacity style={styles.remoteButton} onPress={() => sendKey('DOWN')}>
                <Text style={styles.buttonLabel}>↓</Text>
              </TouchableOpacity>
              <View style={styles.dPadEmpty} />
            </View>
          </View>

          <View style={styles.padSection}>
            <Text style={styles.sectionTitle}>Control</Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('HOME')}>
                <Text style={styles.funcButtonLabel}>HOME</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('BACK')}>
                <Text style={styles.funcButtonLabel}>BACK</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.padSection}>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.funcButton, styles.powerButton]} onPress={() => sendKey('POWER')}>
                <Text style={styles.powerLabel}>⊙ POWER</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('VOL_UP')}>
                <Text style={styles.funcButtonLabel}>VOL+</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('VOL_DOWN')}>
                <Text style={styles.funcButtonLabel}>VOL−</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.padSection}>
            <Text style={styles.sectionTitle}>Apps</Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('NETFLIX')}>
                <Text style={styles.funcButtonLabel}>Netflix</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.funcButton} onPress={() => sendKey('YOUTUBE')}>
                <Text style={styles.funcButtonLabel}>YouTube</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECE5DD',
    paddingHorizontal: 15,
  },
  connectionSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#075E54',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputEnabled: {
    backgroundColor: 'white',
  },
  connectButton: {
    backgroundColor: '#25D366',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  disconnectButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  connectedStatus: {
    backgroundColor: '#DCF8C6',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#25D366',
  },
  connectedText: {
    color: '#075E54',
    fontWeight: 'bold',
    fontSize: 14,
  },
  padSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#075E54',
    marginBottom: 15,
    textAlign: 'center',
  },
  dPad: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  dPadEmpty: {
    width: 70,
    height: 70,
  },
  remoteButton: {
    width: 70,
    height: 70,
    backgroundColor: 'white',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
    marginBottom: 5,
  },
  buttonLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#075E54',
  },
  okButton: {
    backgroundColor: '#25D366',
  },
  okButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 10,
  },
  funcButton: {
    flex: 1,
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  powerButton: {
    backgroundColor: '#ff4444',
  },
  funcButtonLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#075E54',
  },
  powerLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default RemoteScreen;
