<script>
  import { fly, fade } from 'svelte/transition'

  /** @type {{ id: number, name: string, slug: string, default_communication_prompt: string | null }} */
  let { store, postings, submitted, pushEvent } = $props()

  // ── Step state ──────────────────────────────────────────────────────────────
  let currentStep = $state(1)

  // Step 1
  let selectedIds = $state(/** @type {number[]} */ ([]))

  // Step 2
  let fullName = $state('')
  let phone = $state('')
  let email = $state('')

  // Step 3
  let startWhen = $state('')
  let hoursPreference = $state('full_time')

  // Step 4
  let resumeTab = $state(/** @type {'upload' | 'write'} */ ('upload'))
  let resumeFile = $state(/** @type {File | null} */ (null))
  let resumeText = $state('')

  // Step 5 – communication
  let communicationResponse = $state('')

  // Step 5.5 – video
  let videoFile = $state(/** @type {File | null} */ (null))

  // Validation errors
  let errors = $state(/** @type {Record<string, string>} */ ({}))

  // ── Derived values ───────────────────────────────────────────────────────────
  let primaryPostings = $derived(postings.filter(p => !p.is_similar))
  let similarPostings = $derived(postings.filter(p => p.is_similar))

  let selectedPostings = $derived(postings.filter(p => selectedIds.includes(p.id)))

  let showCommunicationStep = $derived(
    selectedPostings.some(p => p.communication_prompt && p.communication_prompt.trim() !== '') ||
    (store.default_communication_prompt && store.default_communication_prompt.trim() !== '')
  )

  let showVideoStep = $derived(selectedPostings.some(p => p.video_required))

  let communicationPrompt = $derived.by(() => {
    const fromPosting = selectedPostings.find(p => p.communication_prompt && p.communication_prompt.trim() !== '')
    if (fromPosting) return fromPosting.communication_prompt
    if (store.default_communication_prompt && store.default_communication_prompt.trim() !== '') {
      return store.default_communication_prompt
    }
    return 'Why do you want to work here?'
  })

  // The ordered list of step numbers that are actually shown
  let visibleSteps = $derived.by(() => {
    const steps = [1, 2, 3, 4]
    if (showCommunicationStep) steps.push(5)
    if (showVideoStep) steps.push(5.5)
    return steps
  })

  let totalSteps = $derived(visibleSteps.length)

  let currentStepIndex = $derived(visibleSteps.indexOf(currentStep))

  let progressPercent = $derived(
    totalSteps > 1 ? Math.round(((currentStepIndex) / (totalSteps - 1)) * 100) : 0
  )

  let isLastStep = $derived(currentStepIndex === totalSteps - 1)

  let employmentTypeLabel = (type) => {
    const map = { full_time: 'Full Time', part_time: 'Part Time', casual: 'Casual' }
    return map[type] ?? type
  }

  let stepLabel = (step) => {
    const labels = {
      1: 'Roles',
      2: 'Details',
      3: 'Availability',
      4: 'Experience',
      5: 'Questions',
      5.5: 'Video',
    }
    return labels[step] ?? ''
  }

  // ── Navigation ───────────────────────────────────────────────────────────────
  function goNext() {
    if (!validate()) return
    const idx = visibleSteps.indexOf(currentStep)
    if (idx < totalSteps - 1) {
      currentStep = visibleSteps[idx + 1]
      errors = {}
    }
  }

  function goBack() {
    const idx = visibleSteps.indexOf(currentStep)
    if (idx > 0) {
      currentStep = visibleSteps[idx - 1]
      errors = {}
    }
  }

  function validate() {
    const newErrors = {}
    if (currentStep === 1) {
      if (selectedIds.length === 0) {
        newErrors.roles = 'Please select at least one role to continue.'
      }
    }
    if (currentStep === 2) {
      if (!fullName.trim()) newErrors.fullName = 'Full name is required.'
      if (!phone.trim()) newErrors.phone = 'Phone number is required.'
    }
    errors = newErrors
    return Object.keys(newErrors).length === 0
  }

  function toggleRole(id) {
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter(x => x !== id)
    } else {
      selectedIds = [...selectedIds, id]
    }
  }

  function handleResumeFile(e) {
    resumeFile = e.target.files?.[0] ?? null
  }

  function handleVideoFile(e) {
    videoFile = e.target.files?.[0] ?? null
  }

  function submitApplication() {
    pushEvent('submit_application', {
      selected_posting_ids: selectedIds,
      full_name: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || null,
      start_when: startWhen.trim() || null,
      employment_type_preference: hoursPreference,
      resume_filename: resumeFile ? resumeFile.name : null,
      resume_text: resumeText.trim() || null,
      communication_response: communicationResponse.trim() || null,
      video_filename: videoFile ? videoFile.name : null,
    })
  }
</script>

<!-- ── Confirmation screen ──────────────────────────────────────────────────── -->
{#if submitted}
  <div
    class="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center"
    in:fade={{ duration: 400 }}
  >
    <div class="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mb-6">
      <svg class="w-10 h-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <h1 class="text-3xl font-bold text-gray-900 mb-3">Application received!</h1>
    <p class="text-lg text-gray-600 leading-relaxed max-w-sm">
      Thank you for applying at <strong>{store.name}</strong>. We'll be in touch soon.
    </p>
  </div>

<!-- ── No open positions ─────────────────────────────────────────────────────── -->
{:else if postings.length === 0}
  <div class="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
    <div class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
      <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
          d="M9 12h6m-3-3v6M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
    <h1 class="text-2xl font-bold text-gray-900 mb-2">No open positions</h1>
    <p class="text-gray-500 leading-relaxed max-w-sm">
      No open positions at <strong>{store.name}</strong> right now. Check back soon!
    </p>
  </div>

<!-- ── Wizard ────────────────────────────────────────────────────────────────── -->
{:else}
  <!-- Progress bar -->
  <div class="fixed top-0 left-0 right-0 z-50">
    <div class="h-1 bg-gray-100">
      <div
        class="h-full bg-teal-500 transition-all duration-500 ease-out"
        style="width: {progressPercent}%"
      ></div>
    </div>

    <!-- Step dots -->
    <div class="bg-white border-b border-gray-100 px-4 py-2">
      <div class="flex items-center justify-center gap-2 max-w-lg mx-auto">
        {#each visibleSteps as step, i}
          <div class="flex items-center">
            <button
              type="button"
              onclick={() => { if (i < currentStepIndex) { currentStep = step; errors = {} } }}
              class={[
                'w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center transition-all duration-200',
                i < currentStepIndex
                  ? 'bg-teal-500 text-white cursor-pointer'
                  : i === currentStepIndex
                    ? 'bg-teal-500 text-white ring-2 ring-teal-200 ring-offset-1'
                    : 'bg-gray-200 text-gray-400 cursor-default'
              ].join(' ')}
              aria-label={stepLabel(step)}
            >
              {#if i < currentStepIndex}
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
              {:else}
                {i + 1}
              {/if}
            </button>
            <!-- Step label — hidden on smallest screens -->
            <span class="hidden sm:block ml-1 mr-2 text-xs font-medium {i === currentStepIndex ? 'text-teal-600' : 'text-gray-400'}">
              {stepLabel(step)}
            </span>
            {#if i < totalSteps - 1}
              <div class="hidden sm:block w-4 h-px bg-gray-200 mx-1"></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Spacer for fixed header -->
  <div class="h-[72px]"></div>

  <!-- Step content -->
  <div class="min-h-[calc(100vh-72px-80px)] pb-24">
    <!-- ── STEP 1: Select Roles ─────────────────────────────────────────────── -->
    {#if currentStep === 1}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Let's get started</p>
          <h1 class="text-3xl font-bold text-gray-900 leading-tight">Apply at<br />{store.name}</h1>
          <p class="mt-2 text-gray-500">Select the role(s) you're interested in.</p>
        </div>

        {#if errors.roles}
          <div class="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
            {errors.roles}
          </div>
        {/if}

        <!-- Primary postings -->
        {#if primaryPostings.length > 0}
          <div class="space-y-3 mb-6">
            {#each primaryPostings as posting}
              <button
                type="button"
                onclick={() => toggleRole(posting.id)}
                class={[
                  'w-full text-left bg-white rounded-2xl border-2 p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400',
                  selectedIds.includes(posting.id)
                    ? 'border-teal-500 shadow-sm shadow-teal-100'
                    : 'border-gray-200 hover:border-gray-300'
                ].join(' ')}
                style="min-height: 48px"
              >
                <div class="flex items-start gap-3">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="text-lg font-semibold text-gray-900">{posting.title}</span>
                      <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200">
                        {employmentTypeLabel(posting.employment_type)}
                      </span>
                    </div>
                    {#if posting.description}
                      <p class="mt-1.5 text-sm text-gray-500 leading-relaxed line-clamp-2">{posting.description}</p>
                    {/if}
                  </div>
                  <div class={[
                    'flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-150 mt-0.5',
                    selectedIds.includes(posting.id)
                      ? 'bg-teal-500 border-teal-500'
                      : 'bg-white border-gray-300'
                  ].join(' ')}>
                    {#if selectedIds.includes(posting.id)}
                      <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                      </svg>
                    {/if}
                  </div>
                </div>
              </button>
            {/each}
          </div>
        {/if}

        <!-- Similar postings -->
        {#if similarPostings.length > 0}
          <div>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Also available</p>
            <div class="space-y-3">
              {#each similarPostings as posting}
                <button
                  type="button"
                  onclick={() => toggleRole(posting.id)}
                  class={[
                    'w-full text-left bg-white rounded-2xl border-2 p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400',
                    selectedIds.includes(posting.id)
                      ? 'border-teal-500 shadow-sm shadow-teal-100'
                      : 'border-gray-200 hover:border-gray-300'
                  ].join(' ')}
                  style="min-height: 48px"
                >
                  <div class="flex items-start gap-3">
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="text-lg font-semibold text-gray-900">{posting.title}</span>
                        <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                          {employmentTypeLabel(posting.employment_type)}
                        </span>
                      </div>
                      {#if posting.description}
                        <p class="mt-1.5 text-sm text-gray-500 leading-relaxed line-clamp-2">{posting.description}</p>
                      {/if}
                    </div>
                    <div class={[
                      'flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-150 mt-0.5',
                      selectedIds.includes(posting.id)
                        ? 'bg-teal-500 border-teal-500'
                        : 'bg-white border-gray-300'
                    ].join(' ')}>
                      {#if selectedIds.includes(posting.id)}
                        <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                        </svg>
                      {/if}
                    </div>
                  </div>
                </button>
              {/each}
            </div>
          </div>
        {/if}
      </div>

    <!-- ── STEP 2: Contact Details ─────────────────────────────────────────── -->
    {:else if currentStep === 2}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Step 2</p>
          <h1 class="text-3xl font-bold text-gray-900">Tell us about yourself</h1>
        </div>

        <div class="space-y-5">
          <div>
            <label for="full-name" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Full name <span class="text-red-500">*</span>
            </label>
            <input
              id="full-name"
              type="text"
              autocomplete="name"
              placeholder="Jane Smith"
              bind:value={fullName}
              class={[
                'w-full px-4 py-3.5 text-base rounded-xl border bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400',
                errors.fullName ? 'border-red-400 bg-red-50' : 'border-gray-300'
              ].join(' ')}
              style="min-height: 48px"
            />
            {#if errors.fullName}
              <p class="mt-1.5 text-sm text-red-600">{errors.fullName}</p>
            {/if}
          </div>

          <div>
            <label for="phone" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Phone number <span class="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autocomplete="tel"
              placeholder="0412 345 678"
              bind:value={phone}
              class={[
                'w-full px-4 py-3.5 text-base rounded-xl border bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400',
                errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-300'
              ].join(' ')}
              style="min-height: 48px"
            />
            {#if errors.phone}
              <p class="mt-1.5 text-sm text-red-600">{errors.phone}</p>
            {/if}
          </div>

          <div>
            <label for="email" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Email <span class="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              id="email"
              type="email"
              autocomplete="email"
              placeholder="jane@example.com"
              bind:value={email}
              class="w-full px-4 py-3.5 text-base rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400"
              style="min-height: 48px"
            />
          </div>
        </div>
      </div>

    <!-- ── STEP 3: Availability ────────────────────────────────────────────── -->
    {:else if currentStep === 3}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Step 3</p>
          <h1 class="text-3xl font-bold text-gray-900">When can you start?</h1>
        </div>

        <div class="space-y-6">
          <div>
            <label for="start-when" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Start date
            </label>
            <input
              id="start-when"
              type="text"
              placeholder="e.g. Immediately, 2 weeks notice"
              bind:value={startWhen}
              class="w-full px-4 py-3.5 text-base rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400"
              style="min-height: 48px"
            />
          </div>

          <div>
            <p class="text-sm font-semibold text-gray-700 mb-3">Preferred hours</p>
            <div class="space-y-3">
              {#each [['full_time', 'Full-time'], ['part_time', 'Part-time'], ['casual', 'Casual']] as [value, label]}
                <label class="flex items-center gap-4 p-4 bg-white rounded-xl border-2 cursor-pointer transition-all duration-150 {hoursPreference === value ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}" style="min-height: 48px">
                  <input
                    type="radio"
                    name="hours-preference"
                    {value}
                    bind:group={hoursPreference}
                    class="sr-only"
                  />
                  <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 {hoursPreference === value ? 'border-teal-500 bg-teal-500' : 'border-gray-300'}">
                    {#if hoursPreference === value}
                      <div class="w-2 h-2 rounded-full bg-white"></div>
                    {/if}
                  </div>
                  <span class="text-base font-medium text-gray-800">{label}</span>
                </label>
              {/each}
            </div>
          </div>
        </div>
      </div>

    <!-- ── STEP 4: Resume ──────────────────────────────────────────────────── -->
    {:else if currentStep === 4}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Step 4</p>
          <h1 class="text-3xl font-bold text-gray-900">Your experience</h1>
          <p class="mt-2 text-gray-500">Share your background — or skip if you'd rather tell us in person.</p>
        </div>

        <!-- Tab switcher -->
        <div class="flex bg-gray-100 rounded-xl p-1 mb-5">
          <button
            type="button"
            onclick={() => resumeTab = 'upload'}
            class="flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 {resumeTab === 'upload' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}"
            style="min-height: 48px"
          >
            Upload File
          </button>
          <button
            type="button"
            onclick={() => resumeTab = 'write'}
            class="flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 {resumeTab === 'write' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}"
            style="min-height: 48px"
          >
            Write it out
          </button>
        </div>

        {#if resumeTab === 'upload'}
          <div>
            <label
              for="resume-file"
              class="flex flex-col items-center justify-center w-full min-h-[160px] border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors p-6 text-center"
            >
              <svg class="w-10 h-10 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {#if resumeFile}
                <span class="text-sm font-semibold text-teal-700">{resumeFile.name}</span>
                <span class="text-xs text-gray-400 mt-1">Tap to change</span>
              {:else}
                <span class="text-sm font-medium text-gray-600">Tap to upload your resume</span>
                <span class="text-xs text-gray-400 mt-1">.pdf, .doc, .docx</span>
              {/if}
              <input
                id="resume-file"
                type="file"
                accept=".pdf,.doc,.docx"
                onchange={handleResumeFile}
                class="sr-only"
              />
            </label>
          </div>
        {:else}
          <textarea
            placeholder="Tell us about your relevant experience, previous jobs, skills..."
            bind:value={resumeText}
            rows="8"
            class="w-full px-4 py-3.5 text-base rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 resize-none leading-relaxed"
          ></textarea>
        {/if}
      </div>

    <!-- ── STEP 5: Communication Prompt ───────────────────────────────────── -->
    {:else if currentStep === 5}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Almost there</p>
          <h1 class="text-3xl font-bold text-gray-900">One more thing</h1>
        </div>

        <blockquote class="border-l-4 border-teal-400 pl-4 mb-6">
          <p class="text-lg text-gray-700 leading-relaxed font-medium italic">{communicationPrompt}</p>
        </blockquote>

        <textarea
          placeholder="Type your response here..."
          bind:value={communicationResponse}
          rows="6"
          class="w-full px-4 py-3.5 text-base rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 resize-none leading-relaxed"
        ></textarea>
      </div>

    <!-- ── STEP 5.5: Video Introduction ───────────────────────────────────── -->
    {:else if currentStep === 5.5}
      <div class="px-4 pt-8 pb-4 max-w-lg mx-auto" in:fly={{ x: 40, duration: 280, opacity: 0 }}>
        <div class="mb-8">
          <p class="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-1">Final step</p>
          <h1 class="text-3xl font-bold text-gray-900">Video introduction</h1>
          <p class="mt-3 text-gray-500 leading-relaxed">
            Record a short 30–90 second video introducing yourself. This helps us get to know you before meeting in person.
          </p>
        </div>

        <label
          for="video-file"
          class="flex flex-col items-center justify-center w-full min-h-[200px] border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors p-6 text-center"
        >
          <div class="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          {#if videoFile}
            <span class="text-sm font-semibold text-teal-700">{videoFile.name}</span>
            <span class="text-xs text-gray-400 mt-1">Tap to change</span>
          {:else}
            <span class="text-sm font-medium text-gray-600">Tap to record or upload a video</span>
            <span class="text-xs text-gray-400 mt-1">No file selected</span>
          {/if}
          <input
            id="video-file"
            type="file"
            accept="video/*"
            capture="user"
            onchange={handleVideoFile}
            class="sr-only"
          />
        </label>

        <p class="mt-4 text-xs text-gray-400 text-center">
          This step is optional — you can skip it if you prefer.
        </p>
      </div>
    {/if}
  </div>

  <!-- Sticky bottom nav -->
  <div class="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200">
    <div class="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
      {#if currentStep !== 1}
        <button
          type="button"
          onclick={goBack}
          class="flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors"
          style="min-height: 48px"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      {/if}

      {#if isLastStep}
        <button
          type="button"
          onclick={submitApplication}
          class="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-teal-500 hover:bg-teal-600 active:bg-teal-700 transition-colors shadow-sm shadow-teal-200"
          style="min-height: 48px"
        >
          Submit Application
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      {:else}
        <button
          type="button"
          onclick={goNext}
          class="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-teal-500 hover:bg-teal-600 active:bg-teal-700 transition-colors shadow-sm shadow-teal-200"
          style="min-height: 48px"
        >
          Next
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      {/if}
    </div>
  </div>
{/if}
