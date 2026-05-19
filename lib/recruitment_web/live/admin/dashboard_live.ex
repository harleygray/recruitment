defmodule RecruitmentWeb.Admin.DashboardLive do
  use RecruitmentWeb, :live_view

  @impl true
  def mount(_params, _session, socket) do
    {:ok, socket}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">Superuser Dashboard</h1>
      <nav class="mt-4 space-y-2">
        <div><.link navigate={~p"/admin/users"}>Users</.link></div>
        <div><.link navigate={~p"/admin/stores"}>Stores</.link></div>
        <div><.link navigate={~p"/admin/screening-questions"}>Screening Questions</.link></div>
      </nav>
    </div>
    """
  end
end
