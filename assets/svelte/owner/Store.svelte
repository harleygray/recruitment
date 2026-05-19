<script>
  let { store, open_count, total_count, user_role, pushEvent } = $props()
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8">
      <a href="/dashboard" class="hover:text-gray-900 transition-colors">Dashboard</a>
      <svg class="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-900 font-medium truncate">{store.name}</span>
    </nav>

    <!-- Page heading -->
    <div class="flex items-start justify-between flex-wrap gap-4 mb-8">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">{store.name}</h1>
        <p class="mt-1 text-sm text-gray-500">
          <span class={[
            "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold capitalize",
            user_role === "owner" ? "bg-violet-100 text-violet-700" : "bg-emerald-100 text-emerald-700"
          ].join(' ')}>
            {user_role}
          </span>
        </p>
      </div>
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
      <!-- Open positions -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex items-center gap-5">
        <div class="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center border-l-4 border-emerald-500">
          <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p class="text-3xl font-bold text-gray-900">{open_count}</p>
          <p class="text-sm font-medium text-gray-500 mt-0.5">Open Positions</p>
        </div>
      </div>

      <!-- Total postings -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex items-center gap-5">
        <div class="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center border-l-4 border-blue-500">
          <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <p class="text-3xl font-bold text-gray-900">{total_count}</p>
          <p class="text-sm font-medium text-gray-500 mt-0.5">Total Postings</p>
        </div>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-100">
        <h2 class="text-base font-semibold text-gray-900">Quick Actions</h2>
      </div>
      <div class="divide-y divide-gray-50">

        <!-- Manage job postings -->
        <a
          href={`/stores/${store.id}/job-postings`}
          class="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors group"
        >
          <div class="flex-shrink-0 w-10 h-10 bg-violet-50 rounded-lg flex items-center justify-center group-hover:bg-violet-100 transition-colors">
            <svg class="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div class="flex-1">
            <p class="text-sm font-semibold text-gray-900">Manage Job Postings</p>
            <p class="text-xs text-gray-500 mt-0.5">Create, edit, and manage open positions</p>
          </div>
          <svg class="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>

        <!-- View QR Code -->
        <a
          href={`/stores/${store.id}/qr-code`}
          class="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors group"
        >
          <div class="flex-shrink-0 w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center group-hover:bg-amber-100 transition-colors">
            <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 3.5a.5.5 0 11-1 0 .5.5 0 011 0zM4 8h4v4H4V8zm12 0h4v4h-4V8zM4 16h4v4H4v-4z" />
            </svg>
          </div>
          <div class="flex-1">
            <p class="text-sm font-semibold text-gray-900">View QR Code</p>
            <p class="text-xs text-gray-500 mt-0.5">Display at your store entrance for walk-in applicants</p>
          </div>
          <svg class="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>

      </div>
    </div>

  </div>
</div>
