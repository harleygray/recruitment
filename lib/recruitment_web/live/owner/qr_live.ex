defmodule RecruitmentWeb.Owner.QRLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Repo
  alias Recruitment.Stores.UserStore

  @impl true
  def mount(%{"id" => id}, _session, socket) do
    store = Stores.get_store!(id)
    scope = socket.assigns.current_scope
    user_store = Repo.get_by(UserStore, user_id: scope.user.id, store_id: store.id)

    if is_nil(user_store) do
      {:ok, push_navigate(socket, to: ~p"/dashboard")}
    else
      apply_url = RecruitmentWeb.Endpoint.url() <> "/apply/#{store.slug}"
      {:ok, qr_svg} = Stores.generate_qr_code(store, RecruitmentWeb.Endpoint.url())

      {:ok,
       assign(socket,
         store_data: %{id: store.id, name: store.name, slug: store.slug},
         qr_svg: qr_svg,
         apply_url: apply_url
       )}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <%= if Map.has_key?(assigns, :store_data) do %>
        <.svelte
          name="owner/QR"
          props={%{store: @store_data, qr_svg: @qr_svg, apply_url: @apply_url}}
        />
      <% end %>
    </Layouts.app>
    """
  end
end
