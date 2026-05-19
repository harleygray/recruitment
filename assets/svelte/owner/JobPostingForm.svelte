<script>
  let { posting = null, onSubmit, onCancel, errors = {} } = $props()

  let title = $state('')
  let description = $state('')
  let employment_type = $state('casual')
  let status = $state('open')
  let is_similar = $state(false)
  let video_required = $state(false)
  let communication_prompt = $state('')

  // Reset form fields whenever posting prop changes (new vs edit)
  $effect(() => {
    title = posting?.title ?? ''
    description = posting?.description ?? ''
    employment_type = posting?.employment_type ?? 'casual'
    status = posting?.status ?? 'open'
    is_similar = posting?.is_similar ?? false
    video_required = posting?.video_required ?? false
    communication_prompt = posting?.communication_prompt ?? ''
  })

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({
      title,
      description,
      employment_type,
      status,
      is_similar: is_similar ? 'true' : 'false',
      video_required: video_required ? 'true' : 'false',
      communication_prompt,
      ...(posting?.id ? { posting_id: String(posting.id) } : {})
    })
  }

  const employmentTypeOptions = [
    { value: 'full_time', label: 'Full Time' },
    { value: 'part_time', label: 'Part Time' },
    { value: 'casual', label: 'Casual' },
  ]

  const statusOptions = [
    { value: 'open', label: 'Open' },
    { value: 'paused', label: 'Paused' },
    { value: 'closed', label: 'Closed' },
  ]
</script>

<form onsubmit={handleSubmit} class="flex flex-col h-full">

  <!-- Form header -->
  <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200">
    <h2 class="text-base font-semibold text-gray-900">
      {posting ? 'Edit Posting' : 'New Job Posting'}
    </h2>
    <button
      type="button"
      onclick={onCancel}
      class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
      aria-label="Close"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>

  <!-- Scrollable fields -->
  <div class="flex-1 overflow-y-auto px-6 py-5 space-y-5">

    <!-- Title -->
    <div>
      <label for="form-title" class="block text-sm font-semibold text-gray-700 mb-1.5">
        Job Title <span class="text-red-500">*</span>
      </label>
      <input
        id="form-title"
        type="text"
        bind:value={title}
        placeholder="e.g. Crew Member, Team Leader"
        class={[
          "w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-gray-900 placeholder-gray-400 outline-none transition-colors",
          errors.title
            ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        ].join(' ')}
        required
      />
      {#if errors.title}
        <p class="mt-1 text-xs text-red-600">{errors.title[0]}</p>
      {/if}
    </div>

    <!-- Employment type + Status (side by side on larger panels) -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label for="form-employment-type" class="block text-sm font-semibold text-gray-700 mb-1.5">
          Employment Type <span class="text-red-500">*</span>
        </label>
        <select
          id="form-employment-type"
          bind:value={employment_type}
          class="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white text-gray-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-colors"
        >
          {#each employmentTypeOptions as opt}
            <option value={opt.value}>{opt.label}</option>
          {/each}
        </select>
      </div>

      <div>
        <label for="form-status" class="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
        <select
          id="form-status"
          bind:value={status}
          class="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white text-gray-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-colors"
        >
          {#each statusOptions as opt}
            <option value={opt.value}>{opt.label}</option>
          {/each}
        </select>
      </div>
    </div>

    <!-- Description -->
    <div>
      <label for="form-description" class="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
      <textarea
        id="form-description"
        bind:value={description}
        rows="4"
        placeholder="Describe the role, responsibilities, and requirements..."
        class="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-colors resize-none"
      ></textarea>
    </div>

    <!-- Communication prompt -->
    <div>
      <label for="form-comm-prompt" class="block text-sm font-semibold text-gray-700 mb-1.5">
        Communication Prompt
      </label>
      <textarea
        id="form-comm-prompt"
        bind:value={communication_prompt}
        rows="3"
        placeholder="Optional prompt shown to the applicant during their video response..."
        class="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-colors resize-none"
      ></textarea>
    </div>

    <!-- Checkboxes -->
    <div class="space-y-3">
      <label class="flex items-center gap-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={video_required}
          class="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500 cursor-pointer"
        />
        <div>
          <span class="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">Require video response</span>
          <p class="text-xs text-gray-400">Applicants must record a short video to apply</p>
        </div>
      </label>

      <label class="flex items-center gap-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={is_similar}
          class="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500 cursor-pointer"
        />
        <div>
          <span class="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">Similar to other roles</span>
          <p class="text-xs text-gray-400">This posting is similar to other positions at your store</p>
        </div>
      </label>
    </div>

  </div>

  <!-- Footer actions -->
  <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
    <button
      type="button"
      onclick={onCancel}
      class="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
    >
      Cancel
    </button>
    <button
      type="submit"
      class="px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
    >
      {posting ? 'Save Changes' : 'Create Posting'}
    </button>
  </div>

</form>
