import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, ActivityIndicator, View } from 'react-native';
import { useFocusEffect } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Button } from '@/components/ui/Button';
import { getDB } from '@/utils/db';
import { generateAndSavePlan, UserProfile } from '@/services/planGenerator';

export default function HomeScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activePlan, setActivePlan] = useState<any | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const db = await getDB();
      
      const userProfile = await db.getFirstAsync<UserProfile>('SELECT * FROM UserProfile WHERE id = 1');
      setProfile(userProfile || null);
      
      const plan = await db.getFirstAsync<any>('SELECT * FROM WorkoutPlans WHERE active = 1 ORDER BY created_at DESC LIMIT 1');
      setActivePlan(plan || null);
      
      if (plan) {
        const planSessions = await db.getAllAsync<any>('SELECT * FROM WorkoutSessions WHERE plan_id = ? ORDER BY day_number ASC', [plan.id]);
        setSessions(planSessions);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleGeneratePlan = async () => {
    if (!profile) return;
    setGenerating(true);
    try {
      await generateAndSavePlan(profile);
      await loadData();
    } catch (error) {
      console.error('Failed to generate plan:', error);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#111111', dark: '#000000' }}
      headerImage={
        <ThemedView style={styles.headerSpacer} />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">DinnoFit Dashboard</ThemedText>
      </ThemedView>
      
      {!activePlan ? (
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">No Active Routine</ThemedText>
          {profile ? (
            <View style={styles.content}>
              <ThemedText>We have your biometrics.</ThemedText>
              <ThemedText>Goal: {profile.fitnessGoal}</ThemedText>
              <ThemedText>Frequency: {profile.workoutFrequency}x / week</ThemedText>
              <Button 
                title={generating ? "Generating..." : "Generate AI Routine"} 
                onPress={handleGeneratePlan} 
                disabled={generating}
                style={styles.button}
              />
            </View>
          ) : (
            <ThemedText>Please complete onboarding to generate a routine.</ThemedText>
          )}
        </ThemedView>
      ) : (
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Current Routine Active</ThemedText>
          <ThemedText>Split: {activePlan.split_type}</ThemedText>
          
          <View style={styles.sessionsContainer}>
            <ThemedText type="defaultSemiBold">Upcoming Sessions:</ThemedText>
            {sessions.map((session, i) => (
              <ThemedView key={session.id} style={styles.sessionItem}>
                <ThemedText>Day {session.day_number}: {session.name}</ThemedText>
              </ThemedView>
            ))}
          </View>
        </ThemedView>
      )}

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSpacer: {
    height: 100,
  },
  titleContainer: {
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  content: {
    marginTop: 10,
    gap: 8,
  },
  button: {
    marginTop: 20,
  },
  sessionsContainer: {
    marginTop: 20,
    gap: 8,
  },
  sessionItem: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  }
});
