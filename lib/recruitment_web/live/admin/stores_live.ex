defmodule RecruitmentWeb.Admin.StoresLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores

  @impl true
  def mount(_params, _session, socket) do
    stores = Stores.list_stores(socket.assigns.current_scope)
    {:ok, assign(socket, stores: stores)}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">Stores</h1>
      <ul class="mt-4 space-y-2">
        <li :for={store <- @stores}>
          {store.name}
          <span class="text-sm text-gray-500 ml-2">{store.slug}</span>
          <.link href={~p"/stores/#{store.id}/qr"} target="_blank" class="ml-2 text-sm underline">
            QR
          </.link>
        </li>
      </ul>
      <div class="mt-6">
        <.link navigate={~p"/admin/stores/new"}>+ New Store</.link>
      </div>
    </div>
    """
  end
end
