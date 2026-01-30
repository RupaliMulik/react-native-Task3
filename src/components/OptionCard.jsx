import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const OptionCard = ({ title, description, image, onPress, selected }) => {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
      disabled={selected}
    >
      <View style={styles.row}>
        <Image source={image} style={styles.image} />

        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default OptionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#000',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#3AFF7B',
    backgroundColor: '#16291F',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 12,
    borderRadius:15
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  description: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 6,
  },
});
