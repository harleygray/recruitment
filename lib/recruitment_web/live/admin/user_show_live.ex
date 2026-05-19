defmodule RecruitmentWeb.Admin.UserShowLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts

  @impl true
  def mount(%{"id" => id}, _session, socket) do
    user = Accounts.get_user!(id)
    {:ok, assign(socket, user: serialize_user(user), login_url: nil)}
  end

  @impl true
  def handle_event("toggle_superuser", _params, socket) do
    user = Accounts.get_user!(socket.assigns.user.id)
    {:ok, updated} = Accounts.set_superuser(socket.assigns.current_scope, user, !user.superuser)
    {:noreply, assign(socket, user: serialize_user(updated))}
  end

  @impl true
  def handle_event("toggle_subscription", _params, socket) do
    user = Accounts.get_user!(socket.assigns.user.id)

    {:ok, updated} =
      Accounts.set_subscription_active(
        socket.assigns.current_scope,
        user,
        !user.subscription_active
      )

    {:noreply, assign(socket, user: serialize_user(updated))}
  end

  @impl true
  def handle_event("send_login_link", _params, socket) do
    user = Accounts.get_user!(socket.assigns.user.id)

    {:ok, %{url: url}} =
      Accounts.deliver_login_instructions(user, fn token ->
        url(~p"/users/log-in/#{token}")
      end)

    {:noreply, assign(socket, login_url: url)}
  end

  defp serialize_user(u) do
    %{
      id: u.id,
      email: u.email,
      superuser: u.superuser,
      subscription_active: u.subscription_active,
      inserted_at: DateTime.to_iso8601(u.inserted_at)
    }
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte
        name="admin/UserShow"
        props={%{user: @user, login_url: @login_url}}
        pushEvent="pushEvent"
      />
    </Layouts.app>
    """
  end
end
