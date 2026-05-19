<script>
  let { store, postings, qr_svg, errors, pushEvent } = $props()

  let editing = $state(false)
  let name = $state(store.name)
  let slug = $state(store.slug)
  let prompt = $state(store.default_communication_prompt || '')
  let slugManuallyEdited = $state(false)
  let submitting = $state(false)

  $effect(() => {
    if (!slugManuallyEdited && name !== store.name) {
      slug = name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
    }
  })

  function startEdit() {
    name = store.name
    slug = store.slug
    prompt = store.default_communication_prompt || ''
    slugManuallyEdited = false
    editing = true
  }

  function cancelEdit() {
    editing = false
    slugManuallyEdited = false
  }

  function onSlugInput(e) {
    slugManuallyEdited = true
    slug = e.target.value
  }

  function saveStore() {
    if (!name.trim() || !slug.trim()) return
    submitting = true
    pushEvent('update_store', {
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
    } else if (store && !submitting) {
      editing = false
    }
  })

  function fieldError(field) {
    const errs = errors[field]
    if (!errs || errs.length === 0) return null
    return errs[0]
  }

  function statusBadge(status) {
    const map = {
      open: 'bg-emerald-100 text-emerald-700',
      paused: 'bg-amber-100 text-amber-700',
      closed: 'bg-gray-100 text-gray-500'
    }
    return map[status] || 'bg-gray-100 text-gray-500'
  }

  function employmentLabel(type) {
    const map = {
      full_time: 'Full time',
      part_time: 'Part time',
      casual: 'Casual'
    }
    return map[type] || type
  }

  function formatDate(iso) {
    if (!iso) return '—'
    return new Date(iso).toLocaleDateString('en-AU', { year: 'numeric', month: 'short', day: 'numeric' })
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-3xl px-6 py-10">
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
      <span class="text-gray-700 font-medium">{store.name}</span>
    </nav>

    <!-- Store header -->
    <div class="flex items-start justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">{store.name}</h1>
        <p class="text-sm text-gray-400 mt-1 font-mono">{store.slug}</p>
      </div>
      {#if !editing}
        <button
          type="button"
          onclick={startEdit}
          class="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 shadow-sm transition-colors duration-150"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
      {/if}
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <!-- Left column: details + job postings -->
      <div class="lg:col-span-3 space-y-6">
        <!-- Store details / edit form -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
          {#if editing}
            <div class="p-6 space-y-5">
              <div>
                <label for="edit-name" class="block text-sm font-medium text-gray-700 mb-1.5">Store name</label>
                <input
                  id="edit-name"
                  type="text"
                  bind:value={name}
                  class={[
                    'w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150',
                    fieldError('name') ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'
                  ].join(' ')}
                />
                {#if fieldError('name')}
                  <p class="mt-1.5 text-xs text-red-600">{fieldError('name')}</p>
                {/if}
              </div>

              <div>
                <label for="edit-slug" class="block text-sm font-medium text-gray-700 mb-1.5">Slug</label>
                <input
                  id="edit-slug"
                  type="text"
                  value={slug}
                  oninput={onSlugInput}
                  class={[
                    'w-full px-3.5 py-2.5 text-sm font-mono bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150',
                    fieldError('slug') ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'
                  ].join(' ')}
                />
                {#if fieldError('slug')}
                  <p class="mt-1.5 text-xs text-red-600">{fieldError('slug')}</p>
                {/if}
              </div>

              <div>
                <label for="edit-prompt" class="block text-sm font-medium text-gray-700 mb-1.5">Communication prompt</label>
                <textarea
                  id="edit-prompt"
                  bind:value={prompt}
                  rows="3"
                  class="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-150 resize-none"
                ></textarea>
              </div>

              <div class="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onclick={saveStore}
                  disabled={submitting || !name.trim() || !slug.trim()}
                  class="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150"
                >
                  {submitting ? 'Saving…' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onclick={cancelEdit}
                  class="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-150"
                >
                  Cancel
                </button>
              </div>
            </div>
          {:else}
            <div class="p-6 space-y-4">
              <div class="flex items-center justify-between py-3 border-b border-gray-50">
                <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Created</span>
                <span class="text-sm text-gray-700">{formatDate(store.inserted_at)}</span>
              </div>
              {#if store.default_communication_prompt}
                <div>
                  <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Communication Prompt</span>
                  <p class="mt-2 text-sm text-gray-600 leading-relaxed">{store.default_communication_prompt}</p>
                </div>
              {:else}
                <p class="text-sm text-gray-400 italic">No communication prompt set</p>
              {/if}
            </div>
          {/if}
        </div>

        <!-- Job postings -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div class="px-5 py-4 border-b border-gray-100">
            <h2 class="text-sm font-semibold text-gray-800">Job Postings</h2>
            <p class="text-xs text-gray-400 mt-0.5">{postings.length} {postings.length === 1 ? 'posting' : 'postings'}</p>
          </div>
          {#if postings.length === 0}
            <div class="py-10 text-center text-gray-400">
              <p class="text-sm">No job postings yet</p>
            </div>
          {:else}
            <ul class="divide-y divide-gray-50">
              {#each postings as posting}
                <li class="px-5 py-3.5 flex items-center gap-3">
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-800 truncate">{posting.title}</p>
                    <p class="text-xs text-gray-400 mt-0.5">{employmentLabel(posting.employment_type)}</p>
                  </div>
                  <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(posting.status)}`}>
                    {posting.status}
                  </span>
                </li>
              {/each}
            </ul>
          {/if}
        </div>
      </div>

      <!-- Right column: QR code -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sticky top-6">
          <h2 class="text-sm font-semibold text-gray-800 mb-4">QR Code</h2>
          <div class="bg-gray-50 rounded-lg p-4 flex items-center justify-center border border-gray-100">
            {@html qr_svg}
          </div>
          <p class="text-xs text-gray-400 mt-3 text-center font-mono break-all">/apply/{store.slug}</p>
          <a
            href={`/stores/${store.id}/qr`}
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors duration-150"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download QR
          </a>
        </div>
      </div>
    </div>

    <div class="mt-8">
      <a href="/admin/stores" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Stores
      </a>
    </div>
  </div>
</div>
