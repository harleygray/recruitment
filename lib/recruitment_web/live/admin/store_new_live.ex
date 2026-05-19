defmodule RecruitmentWeb.Admin.StoreNewLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores

  @impl true
  def mount(_params, _session, socket) do
    {:ok, assign(socket, errors: %{})}
  end

  @impl true
  def handle_event(
        "create_store",
        %{"name" => name, "slug" => slug, "default_communication_prompt" => prompt},
        socket
      ) do
    attrs = %{name: name, slug: slug, default_communication_prompt: prompt}

    case Stores.create_store(socket.assigns.current_scope, attrs) do
      {:ok, store} ->
        {:noreply, push_navigate(socket, to: ~p"/admin/stores/#{store.id}")}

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

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte name="admin/StoreNew" props={%{errors: @errors}} />
    </Layouts.app>
    """
  end
end
