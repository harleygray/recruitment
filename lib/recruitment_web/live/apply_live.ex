defmodule RecruitmentWeb.ApplyLive do
  use RecruitmentWeb, :live_view
  alias Recruitment.Stores
  alias Recruitment.Jobs

  @impl true
  def mount(%{"store_slug" => slug}, _session, socket) do
    case Stores.get_store_by_slug(slug) do
      nil ->
        {:ok, assign(socket, not_found: true, store: nil, postings: [], submitted: false)}

      store ->
        all_postings = Jobs.list_job_postings(store.id)
        open_postings = Enum.filter(all_postings, fn p -> p.status == :open end)

        {:ok,
         assign(socket,
           not_found: false,
           store: %{
             id: store.id,
             name: store.name,
             slug: store.slug,
             default_communication_prompt: store.default_communication_prompt
           },
           postings: Enum.map(open_postings, &serialize_posting/1),
           submitted: false
         )}
    end
  end

  @impl true
  def handle_event("submit_application", _params, socket) do
    # Applications context does not exist yet — stub the submission
    # TODO: replace with Applications.submit_application(store, _params) when context is built
    {:noreply, assign(socket, submitted: true)}
  end

  defp serialize_posting(p),
    do: %{
      id: p.id,
      title: p.title,
      description: p.description,
      employment_type: to_string(p.employment_type),
      is_similar: p.is_similar,
      video_required: p.video_required,
      communication_prompt: p.communication_prompt
    }

  @impl true
  def render(assigns) do
    ~H"""
    <%= if @not_found do %>
      <Layouts.app flash={@flash} current_scope={@current_scope}>
        <div class="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <h1 class="text-2xl font-semibold text-gray-900 mb-2">Store not found</h1>
          <p class="text-gray-500">This QR code may be outdated or incorrect.</p>
        </div>
      </Layouts.app>
    <% else %>
      <Layouts.app flash={@flash} current_scope={@current_scope}>
        <.svelte
          name="apply/Apply"
          props={
            %{
              store: @store,
              postings: @postings,
              submitted: @submitted
            }
          }
        />
      </Layouts.app>
    <% end %>
    """
  end
end
