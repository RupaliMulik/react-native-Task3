import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {images} from '../assets/images';

import OptionCard from '../components/OptionCard';

const ExerciseScreen = ({ navigation }:any) => {
  const [progress, setProgress] = useState(20);
  const [selectedId, setSelectedId] = useState(null);

  const options = [
    {
         id: 1, 
         title: 'Necessary', 
         description: 'Exercising is challenging but essential, so I make time by my schedule for it.',
         image: images.necessary,
        },

    { 
         id: 2,
         title: 'Inconvenient',
          description: 'I want to exercise, but something always comes up, and I struggle to do it consistently' ,
         image: images.inconvenient,
        },

    { 
         id: 3, 
         title: 'Enjoyable',
         description: 'Exercise is a natural part of my everyday life' ,
         image: images.enjoyable,
    },
  ];

  const handleSelect = (id:any) => {
    setSelectedId(id);
    setProgress(prev => Math.min(prev + 30, 100));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
        >
        <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>


        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` },
            ]}
          />
        </View>
      </View>

      {/* Question */}
      <Text style={styles.question}>
        Why does exercise matter in your life?
      </Text>

      {/* Options */}
      {options.map(option => (
        <OptionCard
          key={option.id}
          title={option.title}
          description={option.description}
          image={option.image}  
          selected={selectedId === option.id}
          onPress={() => handleSelect(option.id)}
        />
      ))}
    </SafeAreaView>
  );
};

export default ExerciseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 28,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  backArrow: {
    fontSize: 24,
    color: '#fff',
  },

  progressBar: {
    flex: 1,
    height: 10,
    backgroundColor: '#2A2A2A',
    borderRadius: 6,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#6CFF9E',
    borderRadius: 6,
  },

  question: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
  },
});

