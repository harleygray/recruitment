defmodule RecruitmentWeb.Owner.StoreLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Jobs
  alias Recruitment.Repo
  alias Recruitment.Stores.UserStore

  @impl true
  def mount(%{"id" => id}, _session, socket) do
    store = Stores.get_store!(id)
    scope = socket.assigns.current_scope
    user_store = Repo.get_by(UserStore, user_id: scope.user.id, store_id: store.id)

    if is_nil(user_store) do
      {:ok, push_navigate(socket, to: ~p"/dashboard")}
    else
      postings = Jobs.list_job_postings(store.id)
      open_count = Enum.count(postings, fn p -> p.status == :open end)
      total_count = length(postings)

      {:ok,
       assign(socket,
         store_data: %{id: store.id, name: store.name, slug: store.slug},
         open_count: open_count,
         total_count: total_count,
         user_role: to_string(user_store.role)
       )}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <%= if Map.has_key?(assigns, :store_data) do %>
        <.svelte
          name="owner/Store"
          props={
            %{
              store: @store_data,
              open_count: @open_count,
              total_count: @total_count,
              user_role: @user_role
            }
          }
        />
      <% end %>
    </Layouts.app>
    """
  end
end
