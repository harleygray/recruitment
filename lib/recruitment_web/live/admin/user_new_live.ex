defmodule RecruitmentWeb.Admin.UserNewLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Accounts
  alias Recruitment.Stores

  @impl true
  def mount(_params, _session, socket) do
    stores = Stores.list_stores(socket.assigns.current_scope)

    {:ok,
     assign(socket,
       stores: Enum.map(stores, &serialize_store/1),
       login_url: nil,
       errors: %{}
     )}
  end

  @impl true
  def handle_event("create_owner", %{"email" => email, "store_id" => store_id}, socket) do
    url_fun = fn token -> url(~p"/users/log-in/#{token}") end

    case Accounts.create_store_owner(socket.assigns.current_scope, %{email: email}, url_fun) do
      {:ok, {user, login_url}} ->
        store = Stores.get_store!(store_id)
        {:ok, _} = Stores.add_user_to_store(store, user, :owner)
        {:noreply, assign(socket, login_url: login_url, errors: %{})}

      {:error, changeset} ->
        errors =
          Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
            Enum.reduce(opts, msg, fn {key, value}, acc ->
              String.replace(acc, "%{#{key}}", to_string(value))
            end)
          end)

        {:noreply, assign(socket, errors: errors)}
    end
  end

  defp serialize_store(s) do
    %{id: s.id, name: s.name, slug: s.slug}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte
        name="admin/UserNew"
        props={%{stores: @stores, login_url: @login_url, errors: @errors}}
      />
    </Layouts.app>
    """
  end
end
