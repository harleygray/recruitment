<script>
  let { stores, login_url, errors, pushEvent } = $props()

  let email = $state('')
  let store_id = $state(stores.length > 0 ? String(stores[0].id) : '')
  let copied = $state(false)
  let submitting = $state(false)

  function submit() {
    if (!email.trim() || !store_id) return
    submitting = true
    pushEvent('create_owner', { email: email.trim(), store_id }, () => {
      submitting = false
    })
  }

  // Reset submitting when login_url arrives or errors change
  $effect(() => {
    if (login_url || Object.keys(errors).length > 0) {
      submitting = false
    }
  })

  function copyUrl() {
    if (login_url) {
      navigator.clipboard.writeText(login_url).then(() => {
        copied = true
        setTimeout(() => { copied = false }, 2000)
      })
    }
  }

  function fieldError(field) {
    const errs = errors[field]
    if (!errs || errs.length === 0) return null
    return errs[0]
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-lg px-6 py-10">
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
      <span class="text-gray-700 font-medium">New Store Owner</span>
    </nav>

    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Store Owner</h1>
      <p class="text-sm text-gray-500 mt-1">Create an account and get a magic login link</p>
    </div>

    {#if !login_url}
      <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div class="space-y-5">
          <!-- Email field -->
          <div>
            <label for="owner-email" class="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
            <input
              id="owner-email"
              type="email"
              bind:value={email}
              placeholder="owner@example.com"
              class={[
                'w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150',
                fieldError('email')
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-200 focus:ring-violet-500'
              ].join(' ')}
            />
            {#if fieldError('email')}
              <p class="mt-1.5 text-xs text-red-600">{fieldError('email')}</p>
            {/if}
          </div>

          <!-- Store dropdown -->
          <div>
            <label for="owner-store" class="block text-sm font-medium text-gray-700 mb-1.5">Assign to store</label>
            {#if stores.length === 0}
              <div class="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                No stores available. <a href="/admin/stores/new" class="underline hover:no-underline">Create a store first.</a>
              </div>
            {:else}
              <select
                id="owner-store"
                bind:value={store_id}
                class="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150"
              >
                {#each stores as store}
                  <option value={String(store.id)}>{store.name} <span class="text-gray-400">({store.slug})</span></option>
                {/each}
              </select>
            {/if}
          </div>

          <!-- Submit -->
          <button
            type="button"
            onclick={submit}
            disabled={submitting || stores.length === 0 || !email.trim()}
            class="w-full bg-violet-600 hover:bg-violet-700 active:bg-violet-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm"
          >
            {submitting ? 'Creating…' : 'Create Store Owner'}
          </button>
        </div>
      </div>
    {:else}
      <!-- Success state -->
      <div class="bg-white rounded-xl border border-emerald-200 shadow-sm p-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-semibold text-gray-900">Account created successfully</p>
            <p class="text-xs text-gray-500">Share this one-time login link with the store owner</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <input
            type="text"
            readonly
            value={login_url}
            class="flex-1 text-xs font-mono bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-gray-600 focus:outline-none truncate"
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

        <p class="text-xs text-amber-600 mt-3 flex items-center gap-1">
          <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          This link expires after one use
        </p>

        <div class="mt-5 flex gap-3">
          <a href="/admin/users" class="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-150">← Back to Users</a>
          <a href="/admin/users/new" class="text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors duration-150">Create another</a>
        </div>
      </div>
    {/if}

    {#if !login_url}
      <div class="mt-6">
        <a href="/admin/users" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Users
        </a>
      </div>
    {/if}
  </div>
</div>
