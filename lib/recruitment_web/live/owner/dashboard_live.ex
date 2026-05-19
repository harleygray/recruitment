defmodule RecruitmentWeb.Owner.DashboardLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Jobs

  @impl true
  def mount(_params, _session, socket) do
    scope = socket.assigns.current_scope
    stores = Stores.list_stores(scope)

    serialized_stores =
      Enum.map(stores, fn store ->
        postings = Jobs.list_job_postings(store.id)
        open_count = Enum.count(postings, fn p -> p.status == :open end)
        user_store = get_user_store(scope.user.id, store.id)
        role = if user_store, do: to_string(user_store.role), else: "owner"

        %{
          id: store.id,
          name: store.name,
          slug: store.slug,
          open_postings_count: open_count,
          role: role
        }
      end)

    {:ok, assign(socket, stores: serialized_stores)}
  end

  defp get_user_store(user_id, store_id) do
    Recruitment.Repo.get_by(Recruitment.Stores.UserStore,
      user_id: user_id,
      store_id: store_id
    )
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte name="owner/Dashboard" props={%{stores: @stores}} />
    </Layouts.app>
    """
  end
end
