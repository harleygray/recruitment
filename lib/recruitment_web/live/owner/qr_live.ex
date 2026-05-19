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

    socket =
      if is_nil(user_store) do
        push_navigate(socket, to: ~p"/dashboard")
      else
        apply_url = RecruitmentWeb.Endpoint.url() <> "/apply/#{store.slug}"
        {:ok, qr_svg} = Stores.generate_qr_code(store, RecruitmentWeb.Endpoint.url())

        assign(socket,
          store_data: %{id: store.id, name: store.name, slug: store.slug},
          qr_svg: qr_svg,
          apply_url: apply_url
        )
      end

    {:ok, socket}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte
        name="owner/QR"
        props={%{store: @store_data, qr_svg: @qr_svg, apply_url: @apply_url}}
      />
    </Layouts.app>
    """
  end
end
