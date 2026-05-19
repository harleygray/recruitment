defmodule RecruitmentWeb.Admin.UsersLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts

  @impl true
  def mount(_params, _session, socket) do
    users = Accounts.list_users(socket.assigns.current_scope)
    {:ok, assign(socket, users: Enum.map(users, &serialize_user/1))}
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
      <.svelte name="admin/Users" props={%{users: @users}} />
    </Layouts.app>
    """
  end
end
