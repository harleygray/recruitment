defmodule RecruitmentWeb.ApplyLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores

  @impl true
  def mount(%{"store_slug" => slug}, _session, socket) do
    case Stores.get_store_by_slug(slug) do
      nil ->
        {:ok,
         socket
         |> put_flash(:error, "Store not found.")
         |> push_navigate(to: ~p"/")}

      store ->
        {:ok, assign(socket, store: store)}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">Apply at {@store.name}</h1>
      <p class="mt-2 text-gray-600">Application form coming soon.</p>
    </div>
    """
  end
end
