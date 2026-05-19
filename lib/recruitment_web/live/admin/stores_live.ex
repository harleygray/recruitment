defmodule RecruitmentWeb.Admin.StoresLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Jobs

  @impl true
  def mount(_params, _session, socket) do
    stores = Stores.list_stores(socket.assigns.current_scope)

    serialized =
      Enum.map(stores, fn store ->
        postings = Jobs.list_job_postings(store.id)
        serialize_store(store, length(postings))
      end)

    {:ok, assign(socket, stores: serialized)}
  end

  defp serialize_store(s, posting_count) do
    %{
      id: s.id,
      name: s.name,
      slug: s.slug,
      posting_count: posting_count,
      inserted_at: DateTime.to_iso8601(s.inserted_at)
    }
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte name="admin/Stores" props={%{stores: @stores}} />
    </Layouts.app>
    """
  end
end
