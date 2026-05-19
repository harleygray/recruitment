defmodule RecruitmentWeb.Admin.ScreeningQuestionNewLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Jobs
  alias Recruitment.Jobs.ScreeningQuestion

  @impl true
  def mount(_params, _session, socket) do
    changeset = ScreeningQuestion.changeset(%ScreeningQuestion{}, %{})
    {:ok, assign(socket, form: to_form(changeset))}
  end

  @impl true
  def handle_event("validate", %{"screening_question" => params}, socket) do
    changeset =
      %ScreeningQuestion{}
      |> ScreeningQuestion.changeset(params)
      |> Map.put(:action, :validate)

    {:noreply, assign(socket, form: to_form(changeset))}
  end

  @impl true
  def handle_event("save", %{"screening_question" => params}, socket) do
    case Jobs.create_screening_question(socket.assigns.current_scope, params) do
      {:ok, _question} ->
        {:noreply,
         socket
         |> put_flash(:info, "Screening question created.")
         |> push_navigate(to: ~p"/admin/screening-questions")}

      {:error, changeset} ->
        {:noreply, assign(socket, form: to_form(changeset))}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">New Screening Question</h1>
      <.form for={@form} phx-change="validate" phx-submit="save" class="mt-4 space-y-4">
        <.input field={@form[:question_text]} label="Question" />
        <.input
          field={@form[:question_type]}
          label="Type"
          type="select"
          options={[{"Yes/No", "yes_no"}, {"Short answer", "short_answer"}]}
        />
        <.button type="submit">Create Question</.button>
      </.form>
      <div class="mt-6">
        <.link navigate={~p"/admin/screening-questions"}>← Back</.link>
      </div>
    </div>
    """
  end
end
