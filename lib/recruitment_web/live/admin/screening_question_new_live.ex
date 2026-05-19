defmodule RecruitmentWeb.Admin.ScreeningQuestionNewLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Jobs

  @impl true
  def mount(_params, _session, socket) do
    {:ok, assign(socket, errors: %{})}
  end

  @impl true
  def handle_event("create_question", %{"question_text" => text, "question_type" => type}, socket) do
    case Jobs.create_screening_question(socket.assigns.current_scope, %{
           question_text: text,
           question_type: type
         }) do
      {:ok, _question} ->
        {:noreply, push_navigate(socket, to: ~p"/admin/screening-questions")}

      {:error, changeset} ->
        errors =
          Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
            Enum.reduce(opts, msg, fn {key, value}, acc ->
              String.replace(acc, "%{#{key}}", to_string(value))
            end)
          end)

        {:noreply, assign(socket, errors: errors)}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte name="admin/ScreeningQuestionNew" props={%{errors: @errors}} />
    </Layouts.app>
    """
  end
end
