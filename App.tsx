import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

const App = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setVisible(true)}>
        <Text>Show modal</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modal}>
          <View style={styles.box}>
            <Text>This is modal</Text>

            <Pressable onPress={() => setVisible(false)}>
              <Text>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modal: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  box: { backgroundColor: 'white', padding: 20 },
});

export default App;
