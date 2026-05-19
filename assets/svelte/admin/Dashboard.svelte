<script>
  let { user_count, store_count } = $props()
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-5xl px-6 py-10">
    <!-- Header -->
    <div class="mb-10">
      <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Superuser Dashboard</h1>
      <p class="mt-1 text-sm text-gray-500">Recruitment platform administration</p>
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-10">
      <div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div class="flex-shrink-0 w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div>
          <p class="text-3xl font-bold text-gray-900">{user_count}</p>
          <p class="text-sm font-medium text-gray-500 mt-0.5">Total Users</p>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div class="flex-shrink-0 w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <div>
          <p class="text-3xl font-bold text-gray-900">{store_count}</p>
          <p class="text-sm font-medium text-gray-500 mt-0.5">Total Stores</p>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div class="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <p class="text-3xl font-bold text-gray-400">—</p>
          <p class="text-sm font-medium text-gray-500 mt-0.5">Applications <span class="text-xs text-gray-400">(coming soon)</span></p>
        </div>
      </div>
    </div>

    <!-- Navigation tiles -->
    <div class="mb-3">
      <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-widest">Quick Access</h2>
    </div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <a
        href="/admin/users"
        class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-violet-300 transition-all duration-200 flex items-center gap-4"
      >
        <div class="flex-shrink-0 w-10 h-10 bg-violet-50 group-hover:bg-violet-100 rounded-lg flex items-center justify-center transition-colors duration-200">
          <svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div>
          <p class="font-semibold text-gray-900 group-hover:text-violet-700 transition-colors duration-200">Users</p>
          <p class="text-xs text-gray-400 mt-0.5">Manage store owners</p>
        </div>
        <svg class="w-4 h-4 text-gray-300 group-hover:text-violet-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>

      <a
        href="/admin/stores"
        class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-200 flex items-center gap-4"
      >
        <div class="flex-shrink-0 w-10 h-10 bg-emerald-50 group-hover:bg-emerald-100 rounded-lg flex items-center justify-center transition-colors duration-200">
          <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <div>
          <p class="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-200">Stores</p>
          <p class="text-xs text-gray-400 mt-0.5">Manage store locations</p>
        </div>
        <svg class="w-4 h-4 text-gray-300 group-hover:text-emerald-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>

      <a
        href="/admin/screening-questions"
        class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 flex items-center gap-4"
      >
        <div class="flex-shrink-0 w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-200">
          <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p class="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">Screening Questions</p>
          <p class="text-xs text-gray-400 mt-0.5">Manage interview questions</p>
        </div>
        <svg class="w-4 h-4 text-gray-300 group-hover:text-blue-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
</div>
