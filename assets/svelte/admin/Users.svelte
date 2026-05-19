<script>
  let { users } = $props()

  let search = $state('')

  let filtered = $derived(
    search.trim() === ''
      ? users
      : users.filter(u => u.email.toLowerCase().includes(search.trim().toLowerCase()))
  )

  function formatDate(iso) {
    if (!iso) return '—'
    return new Date(iso).toLocaleDateString('en-AU', { year: 'numeric', month: 'short', day: 'numeric' })
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-5xl px-6 py-10">
    <!-- Breadcrumb -->
    <nav class="mb-6 flex items-center gap-2 text-sm text-gray-400">
      <a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-700 font-medium">Users</span>
    </nav>

    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Users</h1>
        <p class="text-sm text-gray-500 mt-0.5">{users.length} total {users.length === 1 ? 'user' : 'users'}</p>
      </div>
      <a
        href="/admin/users/new"
        class="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        New Store Owner
      </a>
    </div>

    <!-- Search -->
    <div class="mb-5">
      <div class="relative">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search by email…"
          bind:value={search}
          class="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150"
        />
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {#if filtered.length === 0}
        <div class="py-16 text-center text-gray-400">
          <svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p class="text-sm">No users found</p>
        </div>
      {:else}
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100 bg-gray-50">
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Roles</th>
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
              <th class="px-5 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {#each filtered as user, i}
              <tr
                class={[
                  'border-b border-gray-50 last:border-b-0 hover:bg-violet-50 cursor-pointer transition-colors duration-100',
                  i % 2 === 1 ? 'bg-gray-50/40' : 'bg-white'
                ].join(' ')}
                onclick={() => window.location.href = `/admin/users/${user.id}`}
              >
                <td class="px-5 py-3.5 font-medium text-gray-800">{user.email}</td>
                <td class="px-5 py-3.5">
                  <div class="flex items-center gap-2">
                    {#if user.superuser}
                      <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">
                        Superuser
                      </span>
                    {/if}
                    {#if user.subscription_active}
                      <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        Active
                      </span>
                    {:else}
                      <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                        Inactive
                      </span>
                    {/if}
                  </div>
                </td>
                <td class="px-5 py-3.5 text-gray-400">{formatDate(user.inserted_at)}</td>
                <td class="px-5 py-3.5">
                  <a
                    href={`/admin/users/${user.id}`}
                    class="text-gray-300 hover:text-violet-500 transition-colors duration-150"
                    onclick={(e) => e.stopPropagation()}
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      {/if}
    </div>
  </div>
</div>
