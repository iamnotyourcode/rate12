import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const YearSelectionScreen = ({ navigation }) => {
  const [customYear, setCustomYear] = useState('');
  const currentYear = new Date().getFullYear();
  const startYear = 1900;
  const recentYears = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const handleYearSelect = (year) => {
    if (year < startYear || year > currentYear) {
      Alert.alert('Invalid Year', `Please select a year between ${startYear} and ${currentYear}`);
      return;
    }
    navigation.navigate('MovieSwipe', { year });
  };

  const handleCustomYear = () => {
    const year = parseInt(customYear);
    if (isNaN(year)) {
      Alert.alert('Invalid Input', 'Please enter a valid year');
      return;
    }
    handleYearSelect(year);
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Rate12</Text>
        <Text style={styles.subtitle}>Choose a year to start rating movies</Text>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Recent Years</Text>
          <View style={styles.yearGrid}>
            {recentYears.map((year) => (
              <TouchableOpacity
                key={year}
                style={styles.yearButton}
                onPress={() => handleYearSelect(year)}
              >
                <Text style={styles.yearButtonText}>{year}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Custom Year</Text>
          <View style={styles.customYearContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter year (1900-2024)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={customYear}
              onChangeText={setCustomYear}
              maxLength={4}
            />
            <TouchableOpacity
              style={styles.customButton}
              onPress={handleCustomYear}
            >
              <Text style={styles.customButtonText}>Go</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
    marginTop: 20,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  yearButton: {
    width: '30%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  yearButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  customYearContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 15,
    fontSize: 18,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginRight: 10,
  },
  customButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 30,
    borderRadius: 15,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  customButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});

export default YearSelectionScreen;

