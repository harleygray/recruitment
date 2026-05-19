defmodule RecruitmentWeb.Owner.JobPostingsLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Jobs
  alias Recruitment.Repo
  alias Recruitment.Stores.UserStore

  @impl true
  def mount(%{"id" => store_id}, _session, socket) do
    store = Stores.get_store!(store_id)
    scope = socket.assigns.current_scope
    user_store = Repo.get_by(UserStore, user_id: scope.user.id, store_id: store.id)

    if is_nil(user_store) do
      {:ok, push_navigate(socket, to: ~p"/dashboard")}
    else
      job_postings = Jobs.list_job_postings(store.id)

      {:ok,
       assign(socket,
         store: store,
         store_data: %{id: store.id, name: store.name},
         postings: Enum.map(job_postings, &serialize_posting/1),
         editing_posting: nil,
         form_errors: %{}
       )}
    end
  end

  @impl true
  def handle_params(%{"posting_id" => id}, _uri, socket) do
    posting = Jobs.get_job_posting!(id)
    {:noreply, assign(socket, editing_posting: serialize_posting(posting), live_action: :edit)}
  end

  def handle_params(_params, _uri, socket), do: {:noreply, socket}

  @impl true
  def handle_event("open_new", _params, socket) do
    {:noreply, assign(socket, live_action: :new, editing_posting: nil)}
  end

  def handle_event("close_form", _params, socket) do
    {:noreply, assign(socket, live_action: :index, editing_posting: nil, form_errors: %{})}
  end

  def handle_event("create_posting", params, socket) do
    attrs = build_attrs(params)

    case Jobs.create_job_posting(socket.assigns.store, attrs) do
      {:ok, _posting} ->
        postings = Jobs.list_job_postings(socket.assigns.store.id)

        {:noreply,
         assign(socket,
           postings: Enum.map(postings, &serialize_posting/1),
           live_action: :index,
           editing_posting: nil,
           form_errors: %{}
         )}

      {:error, changeset} ->
        {:noreply, assign(socket, form_errors: format_errors(changeset))}
    end
  end

  def handle_event("update_posting", %{"posting_id" => posting_id} = params, socket) do
    posting = Jobs.get_job_posting!(posting_id)
    attrs = build_attrs(params)

    case Jobs.update_job_posting(posting, attrs) do
      {:ok, _posting} ->
        postings = Jobs.list_job_postings(socket.assigns.store.id)

        {:noreply,
         assign(socket,
           postings: Enum.map(postings, &serialize_posting/1),
           live_action: :index,
           editing_posting: nil,
           form_errors: %{}
         )}

      {:error, changeset} ->
        {:noreply, assign(socket, form_errors: format_errors(changeset))}
    end
  end

  def handle_event("toggle_status", %{"posting_id" => id, "status" => status}, socket) do
    posting = Jobs.get_job_posting!(id)

    case Jobs.update_job_posting(posting, %{status: status}) do
      {:ok, _posting} ->
        postings = Jobs.list_job_postings(socket.assigns.store.id)
        {:noreply, assign(socket, postings: Enum.map(postings, &serialize_posting/1))}

      {:error, _changeset} ->
        {:noreply, socket}
    end
  end

  defp build_attrs(params) do
    %{
      title: Map.get(params, "title", ""),
      description: Map.get(params, "description", ""),
      employment_type: Map.get(params, "employment_type", "casual"),
      status: Map.get(params, "status", "open"),
      is_similar: Map.get(params, "is_similar", "false") == "true",
      video_required: Map.get(params, "video_required", "false") == "true",
      communication_prompt: Map.get(params, "communication_prompt", "")
    }
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Enum.reduce(opts, msg, fn {key, value}, acc ->
        String.replace(acc, "%{#{key}}", to_string(value))
      end)
    end)
  end

  defp serialize_posting(p) do
    %{
      id: p.id,
      title: p.title,
      description: p.description,
      employment_type: to_string(p.employment_type),
      status: to_string(p.status),
      is_similar: p.is_similar,
      video_required: p.video_required,
      communication_prompt: p.communication_prompt
    }
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <%= if Map.has_key?(assigns, :store_data) do %>
        <.svelte
          name="owner/JobPostings"
          props={
            %{
              store: @store_data,
              postings: @postings,
              editing_posting: @editing_posting,
              live_action: to_string(@live_action),
              form_errors: @form_errors
            }
          }
        />
      <% end %>
    </Layouts.app>
    """
  end
end
