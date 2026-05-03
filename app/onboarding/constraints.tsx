import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { colors, spacing } from '../../constants/theme';
import { initDB, saveUserProfile } from '../../utils/db';
import { supabase } from '../../utils/supabase';
import { useOnboarding } from '../../context/OnboardingContext';

export default function ConstraintsScreen() {
  const { onboardingData, updateOnboardingData } = useOnboarding();
  const [experienceLevel, setExperienceLevel] = useState(onboardingData.experienceLevel);
  const [workoutFrequency, setWorkoutFrequency] = useState(onboardingData.workoutFrequency);
  const [equipmentAccess, setEquipmentAccess] = useState(onboardingData.equipmentAccess);
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    if (experienceLevel && workoutFrequency && equipmentAccess) {
      setLoading(true);
      try {
        await initDB();
        
        // Consolidate final data
        const finalData = {
          ...onboardingData,
          experienceLevel,
          workoutFrequency,
          equipmentAccess,
        };
        
        // 1. Save to SQLite
        await saveUserProfile(finalData);
        
        // 2. Sync to Supabase
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { error: syncError } = await supabase
            .from('profiles')
            .upsert({
              id: user.id,
              name: finalData.name,
              age: parseInt(finalData.age),
              height: parseFloat(finalData.height),
              current_weight: parseFloat(finalData.weight),
              goal_weight: parseFloat(finalData.goalWeight),
              fitness_goal: finalData.fitnessGoal,
              experience_level: finalData.experienceLevel,
              workout_frequency: parseInt(finalData.workoutFrequency),
              equipment_access: finalData.equipmentAccess,
              updated_at: new Date().toISOString(),
            });
            
          if (syncError) {
            console.error('Supabase sync error:', syncError.message);
          }
        }

        // 3. Update context state
        updateOnboardingData({ experienceLevel, workoutFrequency, equipmentAccess });

        // 4. Navigate to main app
        router.replace('/(tabs)');
      } catch (e) {
        console.error('Finalizing onboarding failed:', e);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Typography variant="headlineLarge" color={colors.primary} style={styles.title}>
          Your constraints.
        </Typography>
        <Typography variant="bodyLarge" color={colors.textMuted} style={styles.subtitle}>
          How and where will you be training?
        </Typography>

        <View style={styles.form}>
          <Typography variant="labelCaps" color={colors.textMuted} style={styles.label}>
            EXPERIENCE LEVEL
          </Typography>
          <View style={styles.buttonGroup}>
            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <Button
                key={level}
                variant={experienceLevel === level ? 'primary' : 'outline'}
                label={level}
                onPress={() => setExperienceLevel(level)}
                style={styles.optionButton}
              />
            ))}
          </View>

          <Typography variant="labelCaps" color={colors.textMuted} style={styles.label}>
            WORKOUT FREQUENCY (DAYS/WEEK)
          </Typography>
          <View style={styles.buttonGroup}>
            {['2', '3', '4', '5', '6'].map((freq) => (
              <Button
                key={freq}
                variant={workoutFrequency === freq ? 'primary' : 'outline'}
                label={freq}
                onPress={() => setWorkoutFrequency(freq)}
                style={styles.optionButton}
              />
            ))}
          </View>

          <Typography variant="labelCaps" color={colors.textMuted} style={styles.label}>
            EQUIPMENT ACCESS
          </Typography>
          <View style={styles.buttonGroup}>
            {['Full Gym', 'Dumbbells', 'Barbell', 'Bodyweight'].map((equip) => (
              <Button
                key={equip}
                variant={equipmentAccess === equip ? 'primary' : 'outline'}
                label={equip}
                onPress={() => setEquipmentAccess(equip)}
                style={styles.optionButton}
              />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Button 
            label="Generate Plan" 
            onPress={handleFinish} 
            disabled={!experienceLevel || !workoutFrequency || !equipmentAccess || loading} 
            loading={loading}
          />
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
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  buttonGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionButton: {
    width: 'auto',
    marginBottom: spacing.sm,
  },
  footer: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
});
