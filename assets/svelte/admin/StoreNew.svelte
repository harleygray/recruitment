<script>
  let { errors, pushEvent } = $props()

  let name = $state('')
  let slug = $state('')
  let slugManuallyEdited = $state(false)
  let prompt = $state('')
  let submitting = $state(false)

  // Auto-derive slug from name unless manually edited
  $effect(() => {
    if (!slugManuallyEdited && name) {
      slug = name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
    }
  })

  function onSlugInput(e) {
    slugManuallyEdited = true
    slug = e.target.value
  }

  function submit() {
    if (!name.trim() || !slug.trim()) return
    submitting = true
    pushEvent('create_store', {
      name: name.trim(),
      slug: slug.trim(),
      default_communication_prompt: prompt.trim()
    }, () => {
      submitting = false
    })
  }

  $effect(() => {
    if (Object.keys(errors).length > 0) {
      submitting = false
    }
  })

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
      <a href="/admin/stores" class="hover:text-gray-600 transition-colors duration-150">Stores</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-700 font-medium">New Store</span>
    </nav>

    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Store</h1>
      <p class="text-sm text-gray-500 mt-1">Set up a new franchise location</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div class="space-y-5">
        <!-- Name field -->
        <div>
          <label for="store-name" class="block text-sm font-medium text-gray-700 mb-1.5">Store name</label>
          <input
            id="store-name"
            type="text"
            bind:value={name}
            placeholder="Boost Juice Westfield"
            class={[
              'w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150',
              fieldError('name') ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'
            ].join(' ')}
          />
          {#if fieldError('name')}
            <p class="mt-1.5 text-xs text-red-600">{fieldError('name')}</p>
          {/if}
        </div>

        <!-- Slug field -->
        <div>
          <label for="store-slug" class="block text-sm font-medium text-gray-700 mb-1.5">
            Slug
            <span class="text-xs font-normal text-gray-400 ml-1">(used in QR code URL)</span>
          </label>
          <div class="flex items-center">
            <span class="flex-shrink-0 px-3.5 py-2.5 text-sm text-gray-400 bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg">/apply/</span>
            <input
              id="store-slug"
              type="text"
              value={slug}
              oninput={onSlugInput}
              placeholder="boost-juice-westfield"
              class={[
                'flex-1 px-3.5 py-2.5 text-sm bg-white border rounded-r-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150',
                fieldError('slug') ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'
              ].join(' ')}
            />
          </div>
          {#if fieldError('slug')}
            <p class="mt-1.5 text-xs text-red-600">{fieldError('slug')}</p>
          {:else}
            <p class="mt-1.5 text-xs text-gray-400">Lowercase letters, numbers, and hyphens only</p>
          {/if}
        </div>

        <!-- Communication prompt -->
        <div>
          <label for="store-prompt" class="block text-sm font-medium text-gray-700 mb-1.5">
            Communication prompt
            <span class="text-xs font-normal text-gray-400 ml-1">(optional)</span>
          </label>
          <textarea
            id="store-prompt"
            bind:value={prompt}
            rows="3"
            placeholder="Default communication guidelines for this store…"
            class="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-150 resize-none"
          ></textarea>
        </div>

        <!-- Submit -->
        <button
          type="button"
          onclick={submit}
          disabled={submitting || !name.trim() || !slug.trim()}
          class="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm"
        >
          {submitting ? 'Creating…' : 'Create Store'}
        </button>
      </div>
    </div>

    <div class="mt-6">
      <a href="/admin/stores" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Stores
      </a>
    </div>
  </div>
</div>
