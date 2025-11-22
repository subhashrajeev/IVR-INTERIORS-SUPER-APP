/**
 * More Screen
 * Additional features and settings
 */

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing } from '../../constants/theme';
import { auth } from '../../services/supabase';
import { useAuthStore } from '../../hooks/useAuthStore';

interface MenuItem {
  title: string;
  icon: string;
  iconType: 'MaterialIcons' | 'MaterialCommunityIcons';
  route?: string;
  action?: () => void;
  color?: string;
}

export default function MoreScreen() {
  const router = useRouter();
  const { signOut } = useAuthStore();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await auth.signOut();
          signOut();
        },
      },
    ]);
  };

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Financial',
      items: [
        {
          title: 'Invoices',
          icon: 'receipt',
          iconType: 'MaterialIcons',
          route: '/invoices',
          color: '#3B82F6',
        },
        {
          title: 'Payments',
          icon: 'payment',
          iconType: 'MaterialIcons',
          route: '/payments',
          color: '#10B981',
        },
        {
          title: 'EMI Plans',
          icon: 'calendar-month',
          iconType: 'MaterialIcons',
          route: '/emi-plans',
          color: '#F59E0B',
        },
      ],
    },
    {
      title: 'Operations',
      items: [
        {
          title: 'Inventory',
          icon: 'inventory',
          iconType: 'MaterialIcons',
          route: '/inventory',
          color: '#8B5CF6',
        },
        {
          title: 'Vendors',
          icon: 'store',
          iconType: 'MaterialCommunityIcons',
          route: '/vendors',
          color: '#EC4899',
        },
        {
          title: 'Purchase Orders',
          icon: 'cart',
          iconType: 'MaterialCommunityIcons',
          route: '/purchase-orders',
          color: '#EF4444',
        },
        {
          title: 'Attendance',
          icon: 'fingerprint',
          iconType: 'MaterialIcons',
          route: '/attendance',
          color: '#14B8A6',
        },
      ],
    },
    {
      title: 'Tools',
      items: [
        {
          title: 'Cost Estimator',
          icon: 'calculate',
          iconType: 'MaterialIcons',
          route: '/estimator',
          color: '#3B82F6',
        },
        {
          title: 'Social Media AI',
          icon: 'robot',
          iconType: 'MaterialCommunityIcons',
          route: '/social-ai',
          color: '#EC4899',
        },
        {
          title: '3D Viewer',
          icon: 'rotate-3d-variant',
          iconType: 'MaterialCommunityIcons',
          route: '/3d-viewer',
          color: '#8B5CF6',
        },
        {
          title: 'AR Measurement',
          icon: 'augmented-reality',
          iconType: 'MaterialCommunityIcons',
          route: '/ar-measure',
          color: '#F59E0B',
        },
      ],
    },
    {
      title: 'Settings',
      items: [
        {
          title: 'Profile',
          icon: 'person',
          iconType: 'MaterialIcons',
          route: '/profile',
          color: '#6B7280',
        },
        {
          title: 'Notifications',
          icon: 'notifications',
          iconType: 'MaterialIcons',
          route: '/notifications',
          color: '#EF4444',
        },
        {
          title: 'Help & Support',
          icon: 'help',
          iconType: 'MaterialIcons',
          route: '/help',
          color: '#10B981',
        },
      ],
    },
  ];

  const renderIcon = (
    iconType: 'MaterialIcons' | 'MaterialCommunityIcons',
    name: string,
    color: string
  ) => {
    const IconComponent = iconType === 'MaterialIcons' ? MaterialIcons : MaterialCommunityIcons;
    return <IconComponent name={name as any} size={28} color={color} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More Features</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={styles.menuItem}
                onPress={() => {
                  if (item.route) {
                    router.push(item.route as any);
                  } else if (item.action) {
                    item.action();
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={styles.menuItemLeft}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: (item.color || Colors.light.primary) + '20' },
                    ]}
                  >
                    {renderIcon(item.iconType, item.icon, item.color || Colors.light.primary)}
                  </View>
                  <Text style={styles.menuItemText}>{item.title}</Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={28}
                  color={Colors.light.textSecondary}
                />
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <MaterialIcons name="logout" size={28} color={Colors.light.error} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
    backgroundColor: '#FFF',
  },
  headerTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.light.text,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    padding: Spacing.base,
    borderRadius: 12,
    marginBottom: Spacing.sm,
    height: 70,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuItemText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.light.text,
    flex: 1,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    padding: Spacing.lg,
    borderRadius: 12,
    marginTop: Spacing.xl,
    borderWidth: 2,
    borderColor: Colors.light.error,
    gap: Spacing.md,
    height: 70,
  },
  signOutText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.error,
  },
  version: {
    textAlign: 'center',
    fontSize: FontSizes.sm,
    color: Colors.light.textLight,
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
});
