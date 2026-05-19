defmodule RecruitmentWeb.Admin.UserShowLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts

  @impl true
  def mount(%{"id" => id}, _session, socket) do
    user = Accounts.get_user!(id)
    {:ok, assign(socket, user: user)}
  end

  @impl true
  def handle_event("toggle_superuser", _params, socket) do
    {:ok, updated} =
      Accounts.set_superuser(
        socket.assigns.current_scope,
        socket.assigns.user,
        !socket.assigns.user.superuser
      )

    {:noreply, assign(socket, user: updated)}
  end

  @impl true
  def handle_event("toggle_subscription", _params, socket) do
    {:ok, updated} =
      Accounts.set_subscription_active(
        socket.assigns.current_scope,
        socket.assigns.user,
        !socket.assigns.user.subscription_active
      )

    {:noreply, assign(socket, user: updated)}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">{@user.email}</h1>
      <dl class="mt-4 space-y-2">
        <div>
          <dt class="font-medium">Superuser</dt>
          <dd>
            {@user.superuser |> to_string()}
            <button phx-click="toggle_superuser" class="ml-2 text-sm underline">Toggle</button>
          </dd>
        </div>
        <div>
          <dt class="font-medium">Subscription Active</dt>
          <dd>
            {@user.subscription_active |> to_string()}
            <button phx-click="toggle_subscription" class="ml-2 text-sm underline">Toggle</button>
          </dd>
        </div>
      </dl>
      <div class="mt-6">
        <.link navigate={~p"/admin/users"}>← Back to Users</.link>
      </div>
    </div>
    """
  end
end
