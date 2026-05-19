defmodule Recruitment.Stores.UserStore do
  use Ecto.Schema
  import Ecto.Changeset

  schema "user_stores" do
    field :role, Ecto.Enum, values: [:owner, :manager], default: :manager

    belongs_to :user, Recruitment.Accounts.User
    belongs_to :store, Recruitment.Stores.Store

    timestamps(type: :utc_datetime)
  end

  @required_fields ~w(role user_id store_id)a

  def changeset(user_store, attrs) do
    user_store
    |> cast(attrs, @required_fields)
    |> validate_required(@required_fields)
    |> unique_constraint([:user_id, :store_id])
    |> assoc_constraint(:user)
    |> assoc_constraint(:store)
  end
end
