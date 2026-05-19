<script>
  import JobPostingForm from './JobPostingForm.svelte'

  let { store, postings = [], editing_posting = null, live_action = 'index', form_errors = {}, pushEvent } = $props()

  const showForm = $derived(live_action === 'new' || live_action === 'edit')

  function openNew() {
    pushEvent('open_new', {})
  }

  function closeForm() {
    pushEvent('close_form', {})
  }

  function handleSubmit(formData) {
    if (editing_posting) {
      pushEvent('update_posting', formData)
    } else {
      pushEvent('create_posting', formData)
    }
  }

  function toggleStatus(posting) {
    const nextStatus = posting.status === 'open' ? 'paused' : 'open'
    pushEvent('toggle_status', { posting_id: String(posting.id), status: nextStatus })
  }

  const employmentTypeLabel = {
    full_time: 'Full Time',
    part_time: 'Part Time',
    casual: 'Casual',
  }

  const statusConfig = {
    open: { label: 'Open', classes: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    paused: { label: 'Paused', classes: 'bg-amber-100 text-amber-700 border-amber-200' },
    closed: { label: 'Closed', classes: 'bg-gray-100 text-gray-600 border-gray-200' },
  }

  const empTypeConfig = {
    full_time: 'bg-blue-50 text-blue-700',
    part_time: 'bg-violet-50 text-violet-700',
    casual: 'bg-teal-50 text-teal-700',
  }
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8 flex-wrap">
      <a href="/dashboard" class="hover:text-gray-900 transition-colors">Dashboard</a>
      <svg class="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <a href={`/stores/${store.id}`} class="hover:text-gray-900 transition-colors">{store.name}</a>
      <svg class="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-900 font-medium">Job Postings</span>
    </nav>

    <!-- Header -->
    <div class="flex items-center justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">{store.name}</h1>
        <p class="mt-1 text-sm text-gray-500">Job Postings</p>
      </div>
      <button
        onclick={openNew}
        class="inline-flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors duration-150 flex-shrink-0"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        New Posting
      </button>
    </div>

    <!-- Empty state -->
    {#if postings.length === 0}
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
        <div class="mx-auto w-14 h-14 bg-violet-50 rounded-full flex items-center justify-center mb-4">
          <svg class="w-7 h-7 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <p class="text-base font-semibold text-gray-900 mb-1">No postings yet</p>
        <p class="text-sm text-gray-500 mb-6">Create your first position to start receiving applications.</p>
        <button
          onclick={openNew}
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Create Your First Posting
        </button>
      </div>
    {/if}

    <!-- Postings list -->
    {#if postings.length > 0}
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <!-- Desktop table header -->
        <div class="hidden sm:grid grid-cols-[1fr_auto_auto_auto] gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>Title</span>
          <span class="text-center">Type</span>
          <span class="text-center">Status</span>
          <span class="text-right">Actions</span>
        </div>

        <div class="divide-y divide-gray-50">
          {#each postings as posting}
            <div class="px-6 py-4 flex flex-col sm:grid sm:grid-cols-[1fr_auto_auto_auto] sm:items-center gap-3 sm:gap-4 hover:bg-gray-50/50 transition-colors">

              <!-- Title -->
              <div>
                <p class="text-sm font-semibold text-gray-900">{posting.title}</p>
                {#if posting.description}
                  <p class="text-xs text-gray-500 mt-0.5 line-clamp-1">{posting.description}</p>
                {/if}
                <!-- Mobile: type + status chips inline -->
                <div class="flex items-center gap-2 mt-1.5 sm:hidden">
                  <span class={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${empTypeConfig[posting.employment_type] ?? 'bg-gray-100 text-gray-600'}`}>
                    {employmentTypeLabel[posting.employment_type] ?? posting.employment_type}
                  </span>
                  <span class={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusConfig[posting.status]?.classes ?? 'bg-gray-100 text-gray-600'}`}>
                    {statusConfig[posting.status]?.label ?? posting.status}
                  </span>
                </div>
              </div>

              <!-- Employment type chip (desktop) -->
              <div class="hidden sm:flex justify-center">
                <span class={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${empTypeConfig[posting.employment_type] ?? 'bg-gray-100 text-gray-600'}`}>
                  {employmentTypeLabel[posting.employment_type] ?? posting.employment_type}
                </span>
              </div>

              <!-- Status badge (desktop) -->
              <div class="hidden sm:flex justify-center">
                <span class={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusConfig[posting.status]?.classes ?? 'bg-gray-100 text-gray-600'}`}>
                  {statusConfig[posting.status]?.label ?? posting.status}
                </span>
              </div>

              <!-- Actions -->
              <div class="flex items-center justify-end gap-2">
                <!-- Toggle status (open ↔ paused) — not shown for closed -->
                {#if posting.status !== 'closed'}
                  <button
                    onclick={() => toggleStatus(posting)}
                    class={[
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                      posting.status === 'open'
                        ? "bg-amber-50 hover:bg-amber-100 text-amber-700"
                        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                    ].join(' ')}
                    title={posting.status === 'open' ? 'Pause posting' : 'Reopen posting'}
                  >
                    {#if posting.status === 'open'}
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Pause
                    {:else}
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Reopen
                    {/if}
                  </button>
                {/if}

                <!-- Edit button -->
                <a
                  href={`/stores/${store.id}/job-postings/${posting.id}/edit`}
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </a>
              </div>

            </div>
          {/each}
        </div>
      </div>
    {/if}

  </div>
</div>

<!-- Slide-in form panel overlay -->
{#if showForm}
  <!-- Backdrop -->
  <button
    type="button"
    onclick={closeForm}
    class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity"
    aria-label="Close form"
  ></button>

  <!-- Panel -->
  <div class="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300">
    <JobPostingForm
      posting={editing_posting}
      onSubmit={handleSubmit}
      onCancel={closeForm}
      errors={form_errors}
    />
  </div>
{/if}
