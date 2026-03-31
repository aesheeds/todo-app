import React, { useState } from 'react';
import { StyleSheet, Platform, View, FlatList, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CheckBox, Input, Button } from '@rneui/themed';
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    paddingHorizontal: 16,
  },

  content: {
    flex: 1,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingVertical: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },

  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  inputContainer: {
    flex: 1,
    paddingHorizontal: 0,
    marginHorizontal: 0,
  },

  inputInnerContainer: {
    width: '100%',
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },

  checkboxContainer: {
    padding: 0,
    margin: 0,
    marginRight: 10,
  },

  taskText: {
    fontSize: 18,
    flex: 1,
  },

  taskTextCompleted: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: '#777',
  },

  deleteButton: {
    backgroundColor: '#e53935',
  },

  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
});

export default function App() {
  // default tasks
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish IT Homework', completed: true },
    { key: '2', description: 'Work on website', completed: false },
    { key: '3', description: 'Start new charcoal drawing', completed: false },
  ]);

  // new task input
  const [newTaskText, setNewTaskText] = useState('');

  // toggle task completion
  function toggleTask(key) {
    setTasks((prev) =>
      prev.map((t) => (t.key === key ? { ...t, completed: !t.completed } : t))
    );
  }

  // delete task
  function deleteTask(key) {
    setTasks((prev) => prev.filter((t) => t.key !== key));
  }

  // add new task
  function addTask() {
    const text = newTaskText.trim();
    if (!text) return;

    // add new task to list
    setTasks((prev) => [
      ...prev,
      { 
        key: String(Date.now()), 
        description: text, 
        completed: false 
      },
    ]);
    // clear input
    setNewTaskText('');
  }

  // render each task item
  const renderItem = ({ item }) => (
    // task row with checkbox, description, and delete button
    <View style={styles.taskRow}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
        containerStyle={styles.checkboxContainer}
        checkedIcon={<Ionicons name="checkbox" size={24} color="#2089dc" />}
        uncheckedIcon={<Ionicons name="square-outline" size={24} color="#2089dc" />}
      />
      <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>
        {item.description}
      </Text>
      <Button
        title="Delete"
        size="sm"
        buttonStyle={styles.deleteButton}
        onPress={() => deleteTask(item.key)}
      />
    </View>
  );

  return (
    // makes sure content is displayed correctly
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.content}>
          <Text style={styles.title}>TODO List</Text>

          <View style={styles.addRow}>
            <Input
              placeholder="New task..."
              value={newTaskText}
              onChangeText={setNewTaskText}
              onSubmitEditing={addTask}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputInnerContainer}
            />
            <Button title="Add" onPress={addTask} />
          </View>

          <FlatList
            data={tasks}
            renderItem={renderItem}
            keyExtractor={(item) => item.key}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


