import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors, spacing } from '../../constants/theme';
import { useOnboarding } from '../../context/OnboardingContext';

export default function GoalsScreen() {
  const { onboardingData, updateOnboardingData } = useOnboarding();
  const [goalWeight, setGoalWeight] = useState(onboardingData.goalWeight);
  const [fitnessGoal, setFitnessGoal] = useState(onboardingData.fitnessGoal);

  const handleNext = () => {
    if (goalWeight && fitnessGoal) {
      updateOnboardingData({ goalWeight, fitnessGoal });
      router.push('/onboarding/constraints');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Typography variant="headlineLarge" color={colors.primary} style={styles.title}>
          Set your targets.
        </Typography>
        <Typography variant="bodyLarge" color={colors.textMuted} style={styles.subtitle}>
          What are you aiming to achieve?
        </Typography>

        <View style={styles.form}>
          <Input label="GOAL WEIGHT (KG)" placeholder="e.g., 75" keyboardType="numeric" value={goalWeight} onChangeText={setGoalWeight} />
          
          <Typography variant="labelCaps" color={colors.textMuted} style={styles.label}>
            FITNESS GOAL
          </Typography>
          <View style={styles.buttonGroup}>
            {['Muscle Gain', 'Fat Loss', 'Strength', 'Recomposition', 'General Fitness'].map((goal) => (
              <Button
                key={goal}
                variant={fitnessGoal === goal ? 'primary' : 'outline'}
                label={goal}
                onPress={() => setFitnessGoal(goal)}
                style={styles.goalButton}
              />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Button label="Next" onPress={handleNext} disabled={!goalWeight || !fitnessGoal} />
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
  label: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  buttonGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  goalButton: {
    width: 'auto',
    marginBottom: spacing.sm,
  },
  footer: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
});
