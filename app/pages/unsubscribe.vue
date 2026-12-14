<template>
  <div class="min-h-[100dvh] bg-neutral-100 flex items-center justify-center px-4">
    <div class="bg-white rounded-2xl shadow-lg max-w-md w-full p-10 text-center">
      <h1 class="text-2xl font-condensed font-bold uppercase tracking-wide text-trim-purple mb-2">
        Unsubscribe
      </h1>

      <template v-if="!done">
        <p class="text-base font-roboto font-light text-neutral-600 mb-6 leading-relaxed">
          Unsubscribe <span class="font-bold text-neutral-800">{{ email }}</span> from Holos Earth Academy emails?
        </p>
        <p v-if="ready && !email" class="text-sm text-red-600 mb-6">
          No email address provided. Please use the unsubscribe link from your email.
        </p>
        <button
          v-if="email"
          @click="handleUnsubscribe"
          :disabled="submitting"
          class="w-full py-3 px-6 rounded-lg text-white font-roboto font-bold text-base transition cursor-pointer"
          :class="submitting ? 'bg-trim-purple/50 cursor-not-allowed' : 'bg-trim-purple hover:bg-trim-purple-dark'"
        >
          {{ submitting ? 'Unsubscribing...' : 'Unsubscribe' }}
        </button>
      </template>

      <template v-else-if="success">
        <p class="text-base font-roboto text-neutral-600 mb-4 leading-relaxed">
          <span class="font-bold text-neutral-800">{{ email }}</span> has been unsubscribed.
        </p>
        <p class="text-sm font-roboto text-neutral-400">
          You will no longer receive emails from Holos Earth Academy.
        </p>
      </template>

      <template v-else>
        <p class="text-base font-roboto text-red-700 mb-4">
          Something went wrong. Please try again or contact
          <a href="mailto:claudiusvanwyk@gmail.com" class="underline">claudiusvanwyk@gmail.com</a>.
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

// The page is pre-rendered without a query string, and the router briefly
// resets the URL to the bare path while hydrating. So the address is read
// reactively from the route (which restores the query) and, as a fallback,
// from the URL as it was when the page first loaded in the browser.
const route = useRoute()
const initialSearch = import.meta.client ? window.location.search : ''

function cleanEmail(raw: string) {
  // A literal "+" in an unencoded link decodes to a space; emails hold no spaces.
  return raw.replace(/ /g, '+').trim()
}

const email = computed(() => {
  const q = route.query.email
  const fromRoute = cleanEmail((Array.isArray(q) ? q[0] : q) || '')
  if (fromRoute) return fromRoute
  return cleanEmail(new URLSearchParams(initialSearch).get('email') || '')
})

// The email campaign key from the link (e.g. philip-mirkin). Optional; the
// handler validates it and stores NULL for anything it does not accept.
const key = computed(() => {
  const q = route.query.key
  const fromRoute = ((Array.isArray(q) ? q[0] : q) || '').trim()
  if (fromRoute) return fromRoute
  return (new URLSearchParams(initialSearch).get('key') || '').trim()
})

// Only judge "no email" once the client has taken over the prerendered page.
const ready = ref(false)
onMounted(() => { ready.value = true })

const submitting = ref(false)
const done = ref(false)
const success = ref(false)

const LAMBDA_URL = 'https://576l7bs7a37yqrkc55h35jx4hu0wlftm.lambda-url.eu-west-1.on.aws/'

async function handleUnsubscribe() {
  submitting.value = true
  try {
    const res = await fetch(LAMBDA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'unsubscribe', email: email.value, ...(key.value ? { key: key.value } : {}) }),
    })
    success.value = res.ok
  } catch {
    success.value = false
  }
  done.value = true
  submitting.value = false
}

const config = useRuntimeConfig().public
const siteUrl = config.siteUrl as string

useSeoMeta({
  title: 'Unsubscribe | Holos Earth Academy',
  robots: 'noindex, nofollow',
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/unsubscribe/` }],
})
</script>
