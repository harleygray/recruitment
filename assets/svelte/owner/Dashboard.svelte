<script>
  let { stores = [], pushEvent } = $props()
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">My Stores</h1>
      <p class="mt-1 text-sm text-gray-500">Manage your store positions and recruitment</p>
    </div>

    <!-- Empty state -->
    {#if stores.length === 0}
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
        <div class="mx-auto w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg class="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <p class="text-base font-semibold text-gray-900 mb-1">No stores assigned</p>
        <p class="text-sm text-gray-500">You have no stores assigned yet. Contact your platform admin.</p>
      </div>
    {/if}

    <!-- Store grid -->
    {#if stores.length > 0}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {#each stores as store}
          <div class="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
            <!-- Card top accent bar based on role -->
            <div class={[
              "h-1 w-full",
              store.role === "owner" ? "bg-violet-500" : "bg-emerald-500"
            ].join(' ')}></div>

            <div class="p-6 flex flex-col flex-1">
              <!-- Store name + role badge -->
              <div class="flex items-start justify-between gap-3 mb-4">
                <h2 class="text-xl font-bold text-gray-900 leading-tight">{store.name}</h2>
                <span class={[
                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap flex-shrink-0",
                  store.role === "owner"
                    ? "bg-violet-100 text-violet-700"
                    : "bg-emerald-100 text-emerald-700"
                ].join(' ')}>
                  {store.role}
                </span>
              </div>

              <!-- Open positions count -->
              <div class="flex items-center gap-2 mb-6">
                <div class="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span class="text-sm text-gray-600">
                  <span class="font-semibold text-gray-900">{store.open_postings_count}</span>
                  {store.open_postings_count === 1 ? "open position" : "open positions"}
                </span>
              </div>

              <!-- Manage button -->
              <a
                href={`/stores/${store.id}`}
                class="mt-auto inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-xl transition-colors duration-150"
              >
                Manage Store
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        {/each}
      </div>
    {/if}

  </div>
</div>
