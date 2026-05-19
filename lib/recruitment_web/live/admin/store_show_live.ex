defmodule RecruitmentWeb.Admin.StoreShowLive do
  use RecruitmentWeb, :live_view

  alias Recruitment.Stores
  alias Recruitment.Jobs

  @impl true
  def mount(%{"id" => id}, _session, socket) do
    store = Stores.get_store!(id)
    postings = Jobs.list_job_postings(store.id)

    base_url = RecruitmentWeb.Endpoint.url()
    {:ok, qr_svg} = Stores.generate_qr_code(store, base_url)

    {:ok,
     assign(socket,
       store: serialize_store(store),
       postings: Enum.map(postings, &serialize_posting/1),
       qr_svg: qr_svg,
       errors: %{}
     )}
  end

  @impl true
  def handle_event(
        "update_store",
        %{"name" => name, "slug" => slug, "default_communication_prompt" => prompt},
        socket
      ) do
    store = Stores.get_store!(socket.assigns.store.id)
    attrs = %{name: name, slug: slug, default_communication_prompt: prompt}

    case Stores.update_store(socket.assigns.current_scope, store, attrs) do
      {:ok, updated} ->
        base_url = RecruitmentWeb.Endpoint.url()
        {:ok, qr_svg} = Stores.generate_qr_code(updated, base_url)

        {:noreply,
         assign(socket,
           store: serialize_store(updated),
           qr_svg: qr_svg,
           errors: %{}
         )}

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
    %{
      id: s.id,
      name: s.name,
      slug: s.slug,
      default_communication_prompt: s.default_communication_prompt,
      inserted_at: DateTime.to_iso8601(s.inserted_at)
    }
  end

  defp serialize_posting(p) do
    %{
      id: p.id,
      title: p.title,
      employment_type: p.employment_type,
      status: p.status
    }
  end

  @impl true
  def render(assigns) do
    ~H"""
    <Layouts.app flash={@flash} current_scope={@current_scope}>
      <.svelte
        name="admin/StoreShow"
        props={%{store: @store, postings: @postings, qr_svg: @qr_svg, errors: @errors}}
      />
    </Layouts.app>
    """
  end
end
