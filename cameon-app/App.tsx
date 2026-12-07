import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, MONO_FONT } from './src/theme';
import { AppTab, TakeClip } from './src/types/cameon';
import { ViewfinderStudio } from './src/components/ViewfinderStudio';
import { TakesStitchStudio } from './src/components/TakesStitchStudio';
import { PlansAndPrivacyScreen } from './src/components/PlansAndPrivacyScreen';

const INITIAL_TAKES: TakeClip[] = [
  {
    id: 'sample-1',
    index: 1,
    durationSec: 6,
    aspectMode: 'BOTH',
    layout: 'PiP',
    resolution: '4K · 60',
    createdAt: '00:01',
    outputs: ['9:16 Vertical', '16:9 Widescreen', 'Original Master'],
    simulated: true,
  },
  {
    id: 'sample-2',
    index: 2,
    durationSec: 9,
    aspectMode: 'BOTH',
    layout: 'Split',
    resolution: '4K · 60',
    createdAt: '00:02',
    outputs: ['9:16 Vertical', '16:9 Widescreen', 'Original Master'],
    simulated: true,
  },
];

export default function App() {
  const [tab, setTab] = useState<AppTab>('camera');
  const [takes, setTakes] = useState<TakeClip[]>(INITIAL_TAKES);

  const handleSaveTake = (
    draft: Omit<TakeClip, 'id' | 'index' | 'createdAt'>,
  ) => {
    setTakes((prev) => [
      {
        ...draft,
        id: `take-${Date.now()}`,
        index: prev.length + 1,
        createdAt: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const handleDeleteTake = (id: string) => {
    setTakes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveTake = (index: number, direction: -1 | 1) => {
    setTakes((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar style="light" />

        <View style={styles.screenBody}>
          {tab === 'camera' && (
            <ViewfinderStudio
              takesCount={takes.length}
              onSaveTake={handleSaveTake}
              onOpenTakes={() => setTab('takes')}
            />
          )}
          {tab === 'takes' && (
            <TakesStitchStudio
              takes={takes}
              onDeleteTake={handleDeleteTake}
              onMoveTake={handleMoveTake}
              onRetake={() => setTab('camera')}
            />
          )}
          {tab === 'plans' && <PlansAndPrivacyScreen />}
        </View>

        <View style={styles.tabBar}>
          {[
            { id: 'camera' as const, label: 'STUDIO', icon: 'aperture-outline' as const },
            { id: 'takes' as const, label: `TAKES (${takes.length})`, icon: 'film-outline' as const },
            { id: 'plans' as const, label: 'PLANS', icon: 'shield-checkmark-outline' as const },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setTab(item.id)}
                style={[styles.tabItem, active && styles.tabItemActive]}
              >
                <Ionicons
                  name={item.icon}
                  size={17}
                  color={active ? COLORS.cream : COLORS.muted}
                />
                <Text
                  style={[styles.tabLabel, active && styles.tabLabelActive]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    safeArea: {
      flex: 1,
      backgroundColor: '#fff',
      backgroundColor: COLORS.bg,
    },
    screenBody: {
      flex: 1,
    },
    tabBar: {
      flexDirection: 'row',
      borderTopWidth: 1,
      borderColor: COLORS.border,
      backgroundColor: COLORS.bg,
      paddingHorizontal: 12,
      paddingVertical: 8,
      gap: 8,
    },
    tabItem: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 10,
      borderRadius: 999,
    },
    tabItemActive: {
      backgroundColor: COLORS.surface,
      borderWidth: 1,
      borderColor: COLORS.borderCard,
    },
    tabLabel: {
      color: COLORS.muted,
      fontFamily: MONO_FONT,
      fontSize: 10,
      letterSpacing: 1.1,
    },
    tabLabelActive: {
      color: COLORS.cream,
      fontWeight: '700',
    },
  });
