defmodule RecruitmentWeb.Admin.ScreeningQuestionsLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Jobs

  @impl true
  def mount(_params, _session, socket) do
    questions = Jobs.list_screening_questions()
    {:ok, assign(socket, questions: Enum.map(questions, &serialize_question/1))}
  end

  @impl true
  def handle_event("deactivate", %{"question_id" => id}, socket) do
    question = Jobs.get_screening_question!(id)
    {:ok, _} = Jobs.deactivate_screening_question(socket.assigns.current_scope, question)
    questions = Jobs.list_screening_questions()
    {:noreply, assign(socket, questions: Enum.map(questions, &serialize_question/1))}
  end

  defp serialize_question(q) do
    %{
      id: q.id,
      question_text: q.question_text,
      question_type: q.question_type,
      is_active: q.is_active
    }
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte name="admin/ScreeningQuestions" props={%{questions: @questions}} />
    </Layouts.app>
    """
  end
end
