<script>
  let { store, qr_svg, apply_url, pushEvent } = $props()

  let copied = $state(false)

  function copyUrl() {
    navigator.clipboard.writeText(apply_url).then(() => {
      copied = true
      setTimeout(() => { copied = false }, 2000)
    })
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8 flex-wrap">
      <a href="/dashboard" class="hover:text-gray-900 transition-colors">Dashboard</a>
      <svg class="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <a href={`/stores/${store.id}`} class="hover:text-gray-900 transition-colors truncate">{store.name}</a>
      <svg class="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-900 font-medium">QR Code</span>
    </nav>

    <!-- Page heading -->
    <div class="mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">{store.name} QR Code</h1>
      <p class="mt-1 text-sm text-gray-500">Applicants scan this code to apply for your open positions</p>
    </div>

    <!-- QR Code card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

      <!-- QR code display -->
      <div class="flex items-center justify-center p-10 sm:p-14 bg-white">
        <div class="rounded-xl overflow-hidden shadow-inner">
          {@html qr_svg}
        </div>
      </div>

      <!-- Apply URL + copy -->
      <div class="border-t border-gray-100 px-6 py-5">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Apply URL</p>
        <div class="flex items-center gap-3">
          <code class="flex-1 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 font-mono truncate">
            {apply_url}
          </code>
          <button
            onclick={copyUrl}
            class={[
              "flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150",
              copied
                ? "bg-emerald-100 text-emerald-700"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            ].join(' ')}
          >
            {#if copied}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            {:else}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            {/if}
          </button>
        </div>
      </div>

      <!-- Actions + tip -->
      <div class="border-t border-gray-100 px-6 py-5 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <a
          href={`/stores/${store.id}/qr`}
          class="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-xl transition-colors duration-150"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download PNG
        </a>
        <p class="text-xs text-gray-500 flex items-center gap-1.5">
          <svg class="w-4 h-4 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Print this QR code and display it at your store entrance
        </p>
      </div>

    </div>

  </div>
</div>
