/**
 * Dashboard Home Screen
 * Central hub with access to all 27 modules
 * Senior-friendly design with large icons and clear navigation
 */

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, FontSizes, Spacing, TouchTarget } from '../../constants/theme';
import { useAuthStore } from '../../hooks/useAuthStore';

type ModuleIcon = {
  type: 'MaterialIcons' | 'MaterialCommunityIcons';
  name: string;
};

interface AppModule {
  id: string;
  title: string;
  icon: ModuleIcon;
  color: string;
  route?: string;
}

const modules: AppModule[] = [
  {
    id: '1',
    title: 'Leads CRM',
    icon: { type: 'MaterialIcons', name: 'people' },
    color: '#3B82F6',
    route: '/leads',
  },
  {
    id: '2',
    title: 'Quotations',
    icon: { type: 'MaterialCommunityIcons', name: 'file-document' },
    color: '#8B5CF6',
    route: '/quotations',
  },
  {
    id: '3',
    title: 'Projects',
    icon: { type: 'MaterialCommunityIcons', name: 'folder-multiple' },
    color: '#10B981',
    route: '/projects',
  },
  {
    id: '4',
    title: 'Inventory',
    icon: { type: 'MaterialCommunityIcons', name: 'package-variant' },
    color: '#F59E0B',
    route: '/inventory',
  },
  {
    id: '5',
    title: 'Measurement',
    icon: { type: 'MaterialCommunityIcons', name: 'ruler' },
    color: '#EF4444',
    route: '/measurements',
  },
  {
    id: '6',
    title: 'Catalogs',
    icon: { type: 'MaterialCommunityIcons', name: 'book-open-variant' },
    color: '#EC4899',
    route: '/catalogs',
  },
  {
    id: '7',
    title: 'Agreements',
    icon: { type: 'MaterialCommunityIcons', name: 'file-sign' },
    color: '#6366F1',
    route: '/agreements',
  },
  {
    id: '8',
    title: 'Tasks',
    icon: { type: 'MaterialCommunityIcons', name: 'clipboard-check' },
    color: '#14B8A6',
    route: '/tasks',
  },
  {
    id: '9',
    title: 'Appointments',
    icon: { type: 'MaterialIcons', name: 'calendar-today' },
    color: '#F97316',
    route: '/appointments',
  },
  {
    id: '10',
    title: 'Route Planner',
    icon: { type: 'MaterialIcons', name: 'map' },
    color: '#06B6D4',
    route: '/routes',
  },
  {
    id: '11',
    title: 'Service Tickets',
    icon: { type: 'MaterialCommunityIcons', name: 'ticket' },
    color: '#8B5CF6',
    route: '/tickets',
  },
  {
    id: '12',
    title: 'Payments',
    icon: { type: 'MaterialIcons', name: 'payment' },
    color: '#10B981',
    route: '/payments',
  },
  {
    id: '13',
    title: 'Vendors',
    icon: { type: 'MaterialCommunityIcons', name: 'store' },
    color: '#F59E0B',
    route: '/vendors',
  },
  {
    id: '14',
    title: 'Social Media AI',
    icon: { type: 'MaterialCommunityIcons', name: 'robot' },
    color: '#EC4899',
    route: '/social-ai',
  },
  {
    id: '15',
    title: 'Cost Estimator',
    icon: { type: 'MaterialIcons', name: 'calculate' },
    color: '#3B82F6',
    route: '/estimator',
  },
  {
    id: '16',
    title: 'Before/After',
    icon: { type: 'MaterialCommunityIcons', name: 'image-multiple' },
    color: '#8B5CF6',
    route: '/before-after',
  },
  {
    id: '17',
    title: 'Floor Plan',
    icon: { type: 'MaterialCommunityIcons', name: 'floor-plan' },
    color: '#EF4444',
    route: '/floorplan',
  },
  {
    id: '18',
    title: 'Client Portal',
    icon: { type: 'MaterialCommunityIcons', name: 'account-circle' },
    color: '#10B981',
    route: '/client-portal',
  },
  {
    id: '19',
    title: 'Material Prices',
    icon: { type: 'MaterialIcons', name: 'trending-up' },
    color: '#F59E0B',
    route: '/material-prices',
  },
  {
    id: '20',
    title: 'Virtual Showroom',
    icon: { type: 'MaterialCommunityIcons', name: 'account-box' },
    color: '#06B6D4',
    route: '/showroom',
  },
  {
    id: '21',
    title: 'Attendance',
    icon: { type: 'MaterialIcons', name: 'fingerprint' },
    color: '#14B8A6',
    route: '/attendance',
  },
  {
    id: '22',
    title: '3D Viewer',
    icon: { type: 'MaterialCommunityIcons', name: 'rotate-3d-variant' },
    color: '#8B5CF6',
    route: '/3d-viewer',
  },
  {
    id: '23',
    title: 'AR Measurement',
    icon: { type: 'MaterialCommunityIcons', name: 'augmented-reality' },
    color: '#EC4899',
    route: '/ar-measure',
  },
  {
    id: '24',
    title: 'Analytics',
    icon: { type: 'MaterialIcons', name: 'analytics' },
    color: '#3B82F6',
    route: '/analytics',
  },
  {
    id: '25',
    title: 'Purchase Orders',
    icon: { type: 'MaterialCommunityIcons', name: 'cart' },
    color: '#F97316',
    route: '/purchase-orders',
  },
  {
    id: '26',
    title: 'Daily Route',
    icon: { type: 'MaterialCommunityIcons', name: 'routes' },
    color: '#10B981',
    route: '/daily-route',
  },
  {
    id: '27',
    title: 'Notifications',
    icon: { type: 'MaterialIcons', name: 'notifications' },
    color: '#EF4444',
    route: '/notifications',
  },
];

export default function DashboardScreen() {
  const router = useRouter();
  const { profile } = useAuthStore();

  const renderIcon = (icon: ModuleIcon, color: string, size: number = 36) => {
    const IconComponent = icon.type === 'MaterialIcons' ? MaterialIcons : MaterialCommunityIcons;
    return <IconComponent name={icon.name as any} size={size} color={color} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.light.primary, Colors.light.primaryDark]}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Welcome Back!</Text>
              <Text style={styles.userName}>{profile?.full_name || 'User'}</Text>
            </View>
            <TouchableOpacity style={styles.profileButton}>
              <MaterialIcons name="account-circle" size={48} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickActionButton}>
              <MaterialCommunityIcons name="whatsapp" size={28} color="#25D366" />
              <Text style={styles.quickActionText}>WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <MaterialIcons name="call" size={28} color="#10B981" />
              <Text style={styles.quickActionText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <MaterialIcons name="add-circle" size={28} color="#F59E0B" />
              <Text style={styles.quickActionText}>New Lead</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Modules Grid */}
        <View style={styles.modulesContainer}>
          <Text style={styles.sectionTitle}>All Features</Text>
          <View style={styles.modulesGrid}>
            {modules.map((module) => (
              <TouchableOpacity
                key={module.id}
                style={styles.moduleCard}
                onPress={() => module.route && router.push(module.route as any)}
                activeOpacity={0.7}
              >
                <View style={[styles.moduleIconContainer, { backgroundColor: module.color + '20' }]}>
                  {renderIcon(module.icon, module.color, 32)}
                </View>
                <Text style={styles.moduleTitle} numberOfLines={2}>
                  {module.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSizes.base,
    color: '#FFF',
    opacity: 0.9,
  },
  userName: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: '#FFF',
    marginTop: 4,
  },
  profileButton: {
    padding: 4,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.lg,
  },
  quickActionButton: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: Spacing.md,
    alignItems: 'center',
    width: 100,
    height: 80,
    justifyContent: 'center',
  },
  quickActionText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: Spacing.xs,
  },
  modulesContainer: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  moduleCard: {
    width: '33.33%',
    padding: Spacing.xs,
  },
  moduleIconContainer: {
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  moduleTitle: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.light.text,
    textAlign: 'center',
    lineHeight: 16,
  },
});
