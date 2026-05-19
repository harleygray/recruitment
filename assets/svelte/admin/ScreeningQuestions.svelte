<script>
  let { questions, pushEvent } = $props()

  let confirmingId = $state(null)

  function startDeactivate(id) {
    confirmingId = id
  }

  function cancelDeactivate() {
    confirmingId = null
  }

  function confirmDeactivate(id) {
    pushEvent('deactivate', { question_id: String(id) })
    confirmingId = null
  }

  function typeLabel(type) {
    return type === 'yes_no' ? 'Yes / No' : 'Short answer'
  }

  function typeBadgeClass(type) {
    return type === 'yes_no'
      ? 'bg-blue-100 text-blue-700'
      : 'bg-purple-100 text-purple-700'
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
      <span class="text-gray-700 font-medium">Screening Questions</span>
    </nav>

    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Screening Questions</h1>
        <p class="text-sm text-gray-500 mt-0.5">{questions.length} active {questions.length === 1 ? 'question' : 'questions'}</p>
      </div>
      <a
        href="/admin/screening-questions/new"
        class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        New Question
      </a>
    </div>

    <!-- Questions list -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {#if questions.length === 0}
        <div class="py-16 text-center text-gray-400">
          <svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm">No active screening questions</p>
          <a href="/admin/screening-questions/new" class="mt-2 inline-block text-sm text-blue-600 hover:text-blue-800 font-medium">Add the first question →</a>
        </div>
      {:else}
        <ul class="divide-y divide-gray-100">
          {#each questions as question}
            <li class="px-5 py-4">
              <div class="flex items-start gap-4">
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-800 leading-snug">{question.question_text}</p>
                  <div class="flex items-center gap-2 mt-2">
                    <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${typeBadgeClass(question.question_type)}`}>
                      {typeLabel(question.question_type)}
                    </span>
                  </div>
                </div>

                <div class="flex-shrink-0">
                  {#if confirmingId === question.id}
                    <!-- Inline confirmation -->
                    <div class="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      <span class="text-xs text-red-700 font-medium">Deactivate?</span>
                      <button
                        type="button"
                        onclick={() => confirmDeactivate(question.id)}
                        class="text-xs font-semibold text-red-600 hover:text-red-800 underline transition-colors duration-150"
                      >
                        Yes
                      </button>
                      <span class="text-red-300">·</span>
                      <button
                        type="button"
                        onclick={cancelDeactivate}
                        class="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-150"
                      >
                        Cancel
                      </button>
                    </div>
                  {:else}
                    <button
                      type="button"
                      onclick={() => startDeactivate(question.id)}
                      class="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg border border-transparent hover:border-red-200 transition-all duration-150"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                      </svg>
                      Deactivate
                    </button>
                  {/if}
                </div>
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>
</div>
