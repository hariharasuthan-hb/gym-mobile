import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DashboardStats({ subscription, profile, stats }) {
  const isActiveSubscription = subscription && subscription.status === 'active';

  const StatCard = ({ icon, title, value, subtitle, color, bgColor }) => (
    <View style={[styles.statCard, { backgroundColor: 'white' }]}>
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        {icon}
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={[styles.statValue, { color: color }]}>{value}</Text>
        {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
      </View>
    </View>
  );

  return (
    <View style={styles.statsGrid}>
      {/* Active Subscription Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        }
        title="Active Subscription"
        value={isActiveSubscription ? (subscription.plan_name || 'Active Plan') : 'None'}
        subtitle={isActiveSubscription ? `Expires: ${new Date(subscription.expires_at).toLocaleDateString()}` : 'No active plan'}
        color={isActiveSubscription ? '#2563eb' : '#6b7280'}
        bgColor={isActiveSubscription ? '#dbeafe' : '#f3f4f6'}
      />

      {/* Workout Plans Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
        }
        title="Workout Plans"
        value="3"
        subtitle="Available plans"
        color="#16a34a"
        bgColor="#dcfce7"
      />

      {/* Diet Plans Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
        }
        title="Diet Plans"
        value="3"
        subtitle="Available plans"
        color="#9333ea"
        bgColor="#f3e8ff"
      />

      {/* Activities Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
        }
        title="Activities"
        value={stats?.total_workouts || "12"}
        subtitle="Total completed"
        color="#ea580c"
        bgColor="#fed7aa"
      />

      {/* Member Since Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3a2 2 0 012-2h2a2 2 0 012 2v4m-6 4h6m6 0v10a2 2 0 01-2 2H6a2 2 0 01-2-2V11m6 0V7a2 2 0 012-2h2a2 2 0 012 2v4"></path>
          </svg>
        }
        title="Member Since"
        value={`${profile?.stats?.member_since_days || 0} days`}
        subtitle={profile?.join_date ? `Joined ${new Date(profile.join_date).toLocaleDateString()}` : 'Recent member'}
        color="#dc2626"
        bgColor="#fecaca"
      />

      {/* Profile Status Card */}
      <StatCard
        icon={
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
          </svg>
        }
        title="Profile Status"
        value={profile?.profile_complete ? "Complete" : "Incomplete"}
        subtitle={profile?.profile_complete ? "All info added" : "Add phone & details"}
        color={profile?.profile_complete ? "#16a34a" : "#d97706"}
        bgColor={profile?.profile_complete ? "#dcfce7" : "#fef3c7"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  statSubtitle: {
    fontSize: 10,
    color: '#9ca3af',
  },
});
