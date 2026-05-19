defmodule RecruitmentWeb.Admin.StoreNewLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Stores.Store

  @impl true
  def mount(_params, _session, socket) do
    changeset = Store.changeset(%Store{}, %{})
    {:ok, assign(socket, form: to_form(changeset))}
  end

  @impl true
  def handle_event("validate", %{"store" => params}, socket) do
    changeset =
      %Store{}
      |> Store.changeset(params)
      |> Map.put(:action, :validate)

    {:noreply, assign(socket, form: to_form(changeset))}
  end

  @impl true
  def handle_event("save", %{"store" => params}, socket) do
    case Stores.create_store(socket.assigns.current_scope, params) do
      {:ok, _store} ->
        {:noreply,
         socket
         |> put_flash(:info, "Store created.")
         |> push_navigate(to: ~p"/admin/stores")}

      {:error, changeset} ->
        {:noreply, assign(socket, form: to_form(changeset))}
    end
  end

  @impl true
  def render(assigns) do
    ~H"""
    <div class="p-8">
      <h1 class="text-2xl font-bold">New Store</h1>
      <.form for={@form} phx-change="validate" phx-submit="save" class="mt-4 space-y-4">
        <.input field={@form[:name]} label="Store name" />
        <.input field={@form[:slug]} label="Slug (used in QR URL)" />
        <.input field={@form[:default_communication_prompt]} label="Default communication prompt" type="textarea" />
        <.button type="submit">Create Store</.button>
      </.form>
      <div class="mt-6">
        <.link navigate={~p"/admin/stores"}>← Back</.link>
      </div>
    </div>
    """
  end
end
