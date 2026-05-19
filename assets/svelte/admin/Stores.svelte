<script>
  let { stores } = $props()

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
      <span class="text-gray-700 font-medium">Stores</span>
    </nav>

    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Stores</h1>
        <p class="text-sm text-gray-500 mt-0.5">{stores.length} {stores.length === 1 ? 'store' : 'stores'}</p>
      </div>
      <a
        href="/admin/stores/new"
        class="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        New Store
      </a>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {#if stores.length === 0}
        <div class="py-16 text-center text-gray-400">
          <svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <p class="text-sm">No stores yet</p>
          <a href="/admin/stores/new" class="mt-2 inline-block text-sm text-emerald-600 hover:text-emerald-800 font-medium">Create your first store →</a>
        </div>
      {:else}
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100 bg-gray-50">
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Job Postings</th>
              <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th>
              <th class="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">QR</th>
              <th class="px-5 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {#each stores as store, i}
              <tr
                class={[
                  'border-b border-gray-50 last:border-b-0 hover:bg-emerald-50 cursor-pointer transition-colors duration-100',
                  i % 2 === 1 ? 'bg-gray-50/40' : 'bg-white'
                ].join(' ')}
                onclick={() => window.location.href = `/admin/stores/${store.id}`}
              >
                <td class="px-5 py-3.5 font-medium text-gray-800">{store.name}</td>
                <td class="px-5 py-3.5">
                  <code class="text-xs font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{store.slug}</code>
                </td>
                <td class="px-5 py-3.5 text-gray-500">{store.posting_count}</td>
                <td class="px-5 py-3.5 text-gray-400">{formatDate(store.inserted_at)}</td>
                <td class="px-5 py-3.5 text-right">
                  <a
                    href={`/stores/${store.id}/qr`}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center w-7 h-7 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors duration-150"
                    onclick={(e) => e.stopPropagation()}
                    title="Download QR code"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  </a>
                </td>
                <td class="px-5 py-3.5">
                  <a
                    href={`/admin/stores/${store.id}`}
                    class="text-gray-300 hover:text-emerald-500 transition-colors duration-150"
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
