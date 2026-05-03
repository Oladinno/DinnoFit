import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'react-router-native';
import { router } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors, spacing, borderRadius } from '../../constants/theme';
import { useOnboarding } from '../../context/OnboardingContext';

export default function DemographicsScreen() {
  const { onboardingData, updateOnboardingData } = useOnboarding();
  const [name, setName] = useState(onboardingData.name);
  const [age, setAge] = useState(onboardingData.age);
  const [height, setHeight] = useState(onboardingData.height);
  const [weight, setWeight] = useState(onboardingData.weight);

  const handleNext = () => {
    if (name && age && height && weight) {
      updateOnboardingData({ name, age, height, weight });
      router.push('/onboarding/goals');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Typography variant="headlineLarge" color={colors.primary} style={styles.title}>
          Let's build your profile.
        </Typography>
        <Typography variant="bodyLarge" color={colors.textMuted} style={styles.subtitle}>
          We need some basic info to generate your personalized plan.
        </Typography>

        <View style={styles.form}>
          <Input label="NAME" placeholder="Enter your name" value={name} onChangeText={setName} />
          <Input label="AGE" placeholder="e.g., 28" keyboardType="numeric" value={age} onChangeText={setAge} />
          <Input label="HEIGHT (CM)" placeholder="e.g., 175" keyboardType="numeric" value={height} onChangeText={setHeight} />
          <Input label="CURRENT WEIGHT (KG)" placeholder="e.g., 70" keyboardType="numeric" value={weight} onChangeText={setWeight} />
        </View>

        <View style={styles.footer}>
          <Button label="Next" onPress={handleNext} disabled={!name || !age || !height || !weight} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.marginMobile,
    flexGrow: 1,
  },
  title: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  subtitle: {
    marginBottom: spacing.lg,
  },
  form: {
    flex: 1,
  },
  footer: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
});
