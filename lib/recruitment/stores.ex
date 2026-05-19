defmodule Recruitment.Stores do
  import Ecto.Query, warn: false

  alias Recruitment.Repo
  alias Recruitment.Accounts.Scope
  alias Recruitment.Stores.{Store, UserStore}

  @doc """
  Lists all stores. Superusers see all; store users see only their own stores.
  """
  def list_stores(%Scope{} = scope) do
    if Scope.superuser?(scope) do
      Repo.all(from s in Store, order_by: [asc: s.name])
    else
      from(s in Store,
        join: us in UserStore,
        on: us.store_id == s.id,
        where: us.user_id == ^scope.user.id,
        order_by: [asc: s.name]
      )
      |> Repo.all()
    end
  end

  @doc """
  Gets a single store by id. Raises if not found.
  """
  def get_store!(id), do: Repo.get!(Store, id)

  @doc """
  Gets a single store by slug. Returns nil if not found.
  """
  def get_store_by_slug(slug), do: Repo.get_by(Store, slug: slug)

  @doc """
  Creates a store. Requires a superuser scope.
  """
  def create_store(%Scope{} = scope, attrs) do
    true = Scope.superuser?(scope)

    %Store{}
    |> Store.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a store. Requires a superuser scope.
  """
  def update_store(%Scope{} = scope, %Store{} = store, attrs) do
    true = Scope.superuser?(scope)

    store
    |> Store.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  Associates a user with a store at the given role (:owner or :manager).
  """
  def add_user_to_store(%Store{} = store, user, role) do
    %UserStore{}
    |> UserStore.changeset(%{store_id: store.id, user_id: user.id, role: role})
    |> Repo.insert()
  end

  @doc """
  Generates a QR code SVG for the store's applicant landing URL.

  The `base_url` should be the scheme + host (e.g. "https://app.example.com").
  Returns the SVG string directly (eqrcode always succeeds for valid strings).
  """
  def generate_qr_code(%Store{} = store, base_url) do
    url = "#{base_url}/apply/#{store.slug}"

    svg =
      url
      |> EQRCode.encode()
      |> EQRCode.svg(width: 300)

    {:ok, svg}
  end
end
