<script>
  let { errors, pushEvent } = $props()

  let question_text = $state('')
  let question_type = $state('yes_no')
  let submitting = $state(false)

  function submit() {
    if (!question_text.trim()) return
    submitting = true
    pushEvent('create_question', {
      question_text: question_text.trim(),
      question_type: question_type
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

  const answerPreview = $derived(
    question_type === 'yes_no'
      ? 'Applicants will answer: Yes or No'
      : 'Applicants will type a short written answer'
  )
</script>

<div class="min-h-screen bg-gray-50">
  <div class="mx-auto max-w-lg px-6 py-10">
    <!-- Breadcrumb -->
    <nav class="mb-6 flex items-center gap-2 text-sm text-gray-400">
      <a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <a href="/admin/screening-questions" class="hover:text-gray-600 transition-colors duration-150">Screening Questions</a>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <span class="text-gray-700 font-medium">New Question</span>
    </nav>

    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Screening Question</h1>
      <p class="text-sm text-gray-500 mt-1">Add a question to use in job application screenings</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div class="space-y-6">
        <!-- Question type -->
        <div>
          <p class="text-sm font-medium text-gray-700 mb-3">Question type</p>
          <div class="grid grid-cols-2 gap-3">
            <label class={[
              'relative flex cursor-pointer flex-col items-start rounded-xl border-2 p-4 transition-all duration-150',
              question_type === 'yes_no'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            ].join(' ')}>
              <input
                type="radio"
                name="question_type"
                value="yes_no"
                bind:group={question_type}
                class="sr-only"
              />
              <div class={[
                'w-8 h-8 rounded-lg flex items-center justify-center mb-3',
                question_type === 'yes_no' ? 'bg-blue-100' : 'bg-gray-100'
              ].join(' ')}>
                <svg class={`w-4 h-4 ${question_type === 'yes_no' ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span class={`text-sm font-semibold ${question_type === 'yes_no' ? 'text-blue-700' : 'text-gray-700'}`}>Yes / No</span>
              <span class="text-xs text-gray-400 mt-0.5 leading-snug">Simple boolean answer</span>
            </label>

            <label class={[
              'relative flex cursor-pointer flex-col items-start rounded-xl border-2 p-4 transition-all duration-150',
              question_type === 'short_answer'
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            ].join(' ')}>
              <input
                type="radio"
                name="question_type"
                value="short_answer"
                bind:group={question_type}
                class="sr-only"
              />
              <div class={[
                'w-8 h-8 rounded-lg flex items-center justify-center mb-3',
                question_type === 'short_answer' ? 'bg-purple-100' : 'bg-gray-100'
              ].join(' ')}>
                <svg class={`w-4 h-4 ${question_type === 'short_answer' ? 'text-purple-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </div>
              <span class={`text-sm font-semibold ${question_type === 'short_answer' ? 'text-purple-700' : 'text-gray-700'}`}>Short answer</span>
              <span class="text-xs text-gray-400 mt-0.5 leading-snug">Written text response</span>
            </label>
          </div>

          <!-- Answer preview -->
          <div class={[
            'mt-3 rounded-lg px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 transition-colors duration-200',
            question_type === 'yes_no' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
          ].join(' ')}>
            <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {answerPreview}
          </div>
        </div>

        <!-- Question text -->
        <div>
          <label for="question-text" class="block text-sm font-medium text-gray-700 mb-1.5">Question text</label>
          <textarea
            id="question-text"
            bind:value={question_text}
            rows="3"
            placeholder="e.g. Do you have previous experience in customer service?"
            class={[
              'w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150 resize-none',
              fieldError('question_text')
                ? 'border-red-300 focus:ring-red-500'
                : 'border-gray-200 focus:ring-blue-500'
            ].join(' ')}
          ></textarea>
          {#if fieldError('question_text')}
            <p class="mt-1.5 text-xs text-red-600">{fieldError('question_text')}</p>
          {:else}
            <p class="mt-1.5 text-xs text-gray-400">{question_text.length}/500 characters</p>
          {/if}
        </div>

        <!-- Submit -->
        <button
          type="button"
          onclick={submit}
          disabled={submitting || !question_text.trim()}
          class="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm"
        >
          {submitting ? 'Creating…' : 'Create Question'}
        </button>
      </div>
    </div>

    <div class="mt-6">
      <a href="/admin/screening-questions" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Screening Questions
      </a>
    </div>
  </div>
</div>
