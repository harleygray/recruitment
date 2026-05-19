defmodule RecruitmentWeb.Admin.ScreeningQuestionsLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Jobs

  @impl true
  def mount(_params, _session, socket) do
    questions = Jobs.list_screening_questions()
    {:ok, assign(socket, questions: questions)}
  end

  @impl true
  def handle_event("deactivate", %{"id" => id}, socket) do
    question = Jobs.get_screening_question!(id)
    {:ok, _} = Jobs.deactivate_screening_question(socket.assigns.current_scope, question)
    questions = Jobs.list_screening_questions()
    {:noreply, assign(socket, questions: questions)}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">Screening Questions</h1>
      <ul class="mt-4 space-y-2">
        <li :for={q <- @questions} class="flex items-center gap-4">
          <span>{q.question_text}</span>
          <span class="text-sm text-gray-500">[{q.question_type}]</span>
          <button phx-click="deactivate" phx-value-id={q.id} class="text-sm text-red-600 underline">
            Deactivate
          </button>
        </li>
      </ul>
      <div class="mt-6">
        <.link navigate={~p"/admin/screening-questions/new"}>+ New Question</.link>
      </div>
    </div>
    """
  end
end
