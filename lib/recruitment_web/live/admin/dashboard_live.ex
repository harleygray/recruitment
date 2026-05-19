defmodule RecruitmentWeb.Admin.DashboardLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts
  alias Recruitment.Stores

  @impl true
  def mount(_params, _session, socket) do
    users = Accounts.list_users(socket.assigns.current_scope)
    stores = Stores.list_stores(socket.assigns.current_scope)

    {:ok,
     assign(socket,
       user_count: length(users),
       store_count: length(stores)
     )}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte
        name="admin/Dashboard"
        props={%{user_count: @user_count, store_count: @store_count}}
      />
    </Layouts.app>
    """
  end
end
