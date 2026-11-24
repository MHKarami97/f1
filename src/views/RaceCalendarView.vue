<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import { useSessionsStore, useReminderStore } from '@/stores'
import SkeletonLoader from '@/components/ui/SkeletonLoader.vue'
import ErrorBoundary from '@/components/ui/ErrorBoundary.vue'

const store = useSessionsStore()
const reminderStore = useReminderStore()
const { meetings, isLoading, error } = storeToRefs(store)

onMounted(() => void store.fetchCalendar())

function isCompleted(dateStr: string): boolean {
  return new Date(dateStr) < new Date()
}

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(dateStr))
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h1 class="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
        <span class="w-1.5 h-7 rounded-full bg-f1-red" />
        تقویم مسابقات {{ new Date().getFullYear() }}
      </h1>
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl bg-f1-red/10 border border-f1-red/20 px-4 py-2 text-xs font-bold text-f1-red transition-all hover:bg-f1-red hover:text-white"
        @click="reminderStore.openModal"
      >
        <span>🔔</span>
        <span>{{ reminderStore.linked ? 'یادآور تلگرام فعال است' : 'فعال‌سازی یادآور کل فصل در تلگرام' }}</span>
      </button>
    </div>
    <SkeletonLoader v-if="isLoading" :rows="10" height="h-20" />
    <ErrorBoundary v-else-if="error" :message="error" :on-retry="store.fetchCalendar" />
    <div v-else class="space-y-3">
      <component
        v-for="(meeting, index) in meetings"
        :key="meeting.meeting_key"
        :is="store.sessionKeyForMeeting(meeting.meeting_key) ? RouterLink : 'div'"
        :to="store.sessionKeyForMeeting(meeting.meeting_key) ? `/race/${store.sessionKeyForMeeting(meeting.meeting_key)}` : undefined"
        :class="[
          'flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300',
          isCompleted(meeting.date_start)
            ? 'bg-f1-light-surface dark:bg-f1-dark border-f1-light-border dark:border-f1-border opacity-60'
            : 'card-hover border-f1-light-border dark:border-f1-border',
        ]"
      >
        <span class="text-3xl font-black tabular-nums text-gray-300 dark:text-gray-700 w-8 text-center">{{ index + 1 }}</span>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <h3 class="text-gray-900 dark:text-white font-semibold truncate">{{ meeting.meeting_official_name }}</h3>
            <span
              :class="[
                'text-xs px-2 py-0.5 rounded-full font-medium',
                isCompleted(meeting.date_start) ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400' : 'bg-f1-red/15 text-f1-red',
              ]"
            >
              {{ isCompleted(meeting.date_start) ? 'برگزار شده' : 'پیش رو' }}
            </span>
          </div>
          <p class="text-gray-500 dark:text-gray-400 text-sm">{{ meeting.circuit_short_name }} — {{ meeting.country_name }}</p>
        </div>
        <p class="text-gray-500 dark:text-gray-400 text-sm tabular-nums text-left flex-shrink-0">{{ formatDate(meeting.date_start) }}</p>
      </component>
    </div>
  </div>
</template>