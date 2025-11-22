/**
 * Leads List Screen
 * Complete example module demonstrating the architecture for all 27 modules
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Colors, FontSizes, Spacing } from '../../constants/theme';
import { supabase } from '../../services/supabase';
import { Lead } from '../../types';
import { formatCurrency, formatDate, formatPhone, getStatusColor } from '../../utils/formatters';

export default function LeadsListScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  // Fetch leads
  const { data: leads, isLoading, error, refetch } = useQuery({
    queryKey: ['leads', filter],
    queryFn: async () => {
      let query = supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter !== 'all') {
        query = query.eq('stage', filter);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Lead[];
    },
  });

  const filteredLeads = leads?.filter(
    (lead) =>
      lead.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      lead.area?.toLowerCase().includes(search.toLowerCase())
  );

  const stages = [
    { value: 'all', label: 'All' },
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'qualified', label: 'Qualified' },
    { value: 'quoted', label: 'Quoted' },
    { value: 'won', label: 'Won' },
  ];

  const renderLead = ({ item }: { item: Lead }) => (
    <TouchableOpacity
      style={styles.leadCard}
      onPress={() => router.push(`/leads/${item.id}` as any)}
      activeOpacity={0.7}
    >
      <View style={styles.leadHeader}>
        <View style={styles.leadInfo}>
          <Text style={styles.leadName}>{item.customer_name}</Text>
          <View style={styles.leadMeta}>
            <MaterialIcons name="phone" size={16} color={Colors.light.textSecondary} />
            <Text style={styles.leadMetaText}>{formatPhone(item.phone)}</Text>
          </View>
          {item.area && (
            <View style={styles.leadMeta}>
              <MaterialIcons name="location-on" size={16} color={Colors.light.textSecondary} />
              <Text style={styles.leadMetaText}>{item.area}</Text>
            </View>
          )}
        </View>
        <View style={[styles.stageBadge, { backgroundColor: getStatusColor(item.stage) }]}>
          <Text style={styles.stageText}>{item.stage.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.leadDetails}>
        {item.project_type && (
          <View style={styles.detailItem}>
            <MaterialIcons name="category" size={18} color={Colors.light.textSecondary} />
            <Text style={styles.detailText}>{item.project_type}</Text>
          </View>
        )}
        {item.estimated_value && (
          <View style={styles.detailItem}>
            <MaterialIcons name="currency-rupee" size={18} color={Colors.light.success} />
            <Text style={[styles.detailText, { color: Colors.light.success, fontWeight: '700' }]}>
              {formatCurrency(item.estimated_value)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.leadFooter}>
        <Text style={styles.leadDate}>{formatDate(item.created_at)}</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              // Open WhatsApp
            }}
          >
            <MaterialIcons name="message" size={20} color={Colors.light.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              // Make call
            }}
          >
            <MaterialIcons name="call" size={20} color={Colors.light.success} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Leads CRM</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/leads/create' as any)}
        >
          <MaterialIcons name="add" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={24} color={Colors.light.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, phone, or area..."
          placeholderTextColor={Colors.light.textLight}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <MaterialIcons name="close" size={24} color={Colors.light.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Stage Filters */}
      <View style={styles.filtersContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={stages}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.filterChip, filter === item.value && styles.filterChipActive]}
              onPress={() => setFilter(item.value)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  filter === item.value && styles.filterChipTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.filtersList}
        />
      </View>

      {/* Leads List */}
      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.light.primary} />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <MaterialIcons name="error" size={64} color={Colors.light.error} />
          <Text style={styles.errorText}>Failed to load leads</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : filteredLeads && filteredLeads.length > 0 ? (
        <FlatList
          data={filteredLeads}
          renderItem={renderLead}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshing={isLoading}
          onRefresh={refetch}
        />
      ) : (
        <View style={styles.centerContainer}>
          <MaterialIcons name="people-outline" size={64} color={Colors.light.textLight} />
          <Text style={styles.emptyText}>No leads found</Text>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => router.push('/leads/create' as any)}
          >
            <MaterialIcons name="add" size={24} color="#FFF" />
            <Text style={styles.createButtonText}>Create First Lead</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.light.text,
  },
  addButton: {
    backgroundColor: Colors.light.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    margin: Spacing.lg,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.base,
    borderRadius: 12,
    height: 56,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.base,
    color: Colors.light.text,
    marginLeft: Spacing.md,
  },
  filtersContainer: {
    backgroundColor: '#FFF',
    paddingBottom: Spacing.md,
  },
  filtersList: {
    paddingHorizontal: Spacing.lg,
  },
  filterChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.light.backgroundSecondary,
    marginRight: Spacing.sm,
  },
  filterChipActive: {
    backgroundColor: Colors.light.primary,
  },
  filterChipText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.light.text,
  },
  filterChipTextActive: {
    color: '#FFF',
  },
  listContent: {
    padding: Spacing.lg,
  },
  leadCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: Spacing.base,
    marginBottom: Spacing.md,
  },
  leadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  leadInfo: {
    flex: 1,
  },
  leadName: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  leadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  leadMetaText: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    marginLeft: 4,
  },
  stageBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
    height: 28,
    justifyContent: 'center',
  },
  stageText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: '#FFF',
  },
  leadDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    textTransform: 'capitalize',
  },
  leadFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    paddingTop: Spacing.md,
  },
  leadDate: {
    fontSize: FontSizes.xs,
    color: Colors.light.textLight,
  },
  quickActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing['2xl'],
  },
  errorText: {
    fontSize: FontSizes.lg,
    color: Colors.light.error,
    marginTop: Spacing.lg,
  },
  retryButton: {
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.primary,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: '#FFF',
  },
  emptyText: {
    fontSize: FontSizes.lg,
    color: Colors.light.textSecondary,
    marginTop: Spacing.lg,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.primary,
    borderRadius: 12,
    gap: Spacing.sm,
  },
  createButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: '#FFF',
  },
});
