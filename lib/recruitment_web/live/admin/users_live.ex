defmodule RecruitmentWeb.Admin.UsersLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts

  @impl true
  def mount(_params, _session, socket) do
    users = Accounts.list_users(socket.assigns.current_scope)
    {:ok, assign(socket, users: users)}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">Users</h1>
      <ul class="mt-4 space-y-2">
        <li :for={user <- @users}>
          <.link navigate={~p"/admin/users/#{user.id}"}>{user.email}</.link>
          <span :if={user.superuser} class="ml-2 text-xs text-red-600">[superuser]</span>
          <span :if={user.subscription_active} class="ml-2 text-xs text-green-600">[active]</span>
        </li>
      </ul>
      <div class="mt-6">
        <.link navigate={~p"/admin/stores/new"}>+ Create Store Owner</.link>
      </div>
    </div>
    """
  end
end
