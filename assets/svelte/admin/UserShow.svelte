<script>
  let { user, login_url, pushEvent } = $props()

  let copied = $state(false)

  function toggle(event_name) {
    pushEvent(event_name, {})
  }

  function sendLoginLink() {
    pushEvent('send_login_link', {})
  }

  function copyUrl() {
    if (login_url) {
      navigator.clipboard.writeText(login_url).then(() => {
        copied = true
        setTimeout(() => { copied = false }, 2000)
      })
    }
  }

  function formatDate(iso) {
    if (!iso) return '—'
    return new Date(iso).toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' })
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-2xl px-6 py-10">
    <!-- Breadcrumb -->
    <nav class="mb-6 flex items-center gap-2 text-sm text-gray-400">
      <a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <a href="/admin/users" class="hover:text-gray-600 transition-colors duration-150">Users</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-700 font-medium truncate max-w-xs">{user.email}</span>
    </nav>

    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight break-all">{user.email}</h1>
      <p class="text-sm text-gray-400 mt-1">Joined {formatDate(user.inserted_at)}</p>
    </div>

    <!-- Toggles card -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100 mb-6">
      <!-- Superuser toggle -->
      <div class="px-6 py-5 flex items-center justify-between">
        <div>
          <p class="text-sm font-semibold text-gray-800">Superuser</p>
          <p class="text-xs text-gray-400 mt-0.5">Full admin access to the platform</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={user.superuser}
          onclick={() => toggle('toggle_superuser')}
          class={[
            'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2',
            user.superuser ? 'bg-violet-600' : 'bg-gray-200'
          ].join(' ')}
        >
          <span
            class={[
              'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
              user.superuser ? 'translate-x-5' : 'translate-x-0'
            ].join(' ')}
          ></span>
        </button>
      </div>

      <!-- Subscription toggle -->
      <div class="px-6 py-5 flex items-center justify-between">
        <div>
          <p class="text-sm font-semibold text-gray-800">Subscription Active</p>
          <p class="text-xs text-gray-400 mt-0.5">User has an active subscription</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={user.subscription_active}
          onclick={() => toggle('toggle_subscription')}
          class={[
            'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2',
            user.subscription_active ? 'bg-emerald-500' : 'bg-gray-200'
          ].join(' ')}
        >
          <span
            class={[
              'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
              user.subscription_active ? 'translate-x-5' : 'translate-x-0'
            ].join(' ')}
          ></span>
        </button>
      </div>
    </div>

    <!-- Login link section -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
      <div class="flex items-start justify-between mb-4">
        <div>
          <p class="text-sm font-semibold text-gray-800">Magic Login Link</p>
          <p class="text-xs text-gray-400 mt-0.5">Generate a one-time login link to share with this user</p>
        </div>
        <button
          type="button"
          onclick={sendLoginLink}
          class="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-700 active:bg-black text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors duration-150 shadow-sm"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          Send Link
        </button>
      </div>

      {#if login_url}
        <div class="mt-3">
          <div class="flex items-center gap-2">
            <input
              type="text"
              readonly
              value={login_url}
              class="flex-1 text-xs font-mono bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-violet-500 truncate"
            />
            <button
              type="button"
              onclick={copyUrl}
              class={[
                'flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2.5 rounded-lg border transition-all duration-150',
                copied
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              ].join(' ')}
            >
              {#if copied}
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Copied
              {:else}
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              {/if}
            </button>
          </div>
          <p class="text-xs text-amber-600 mt-2 flex items-center gap-1">
            <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Share this link with the user — it expires after one use
          </p>
        </div>
      {/if}
    </div>

    <!-- Back link -->
    <a href="/admin/users" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Back to Users
    </a>
  </div>
</div>
