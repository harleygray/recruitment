defmodule Recruitment.Stores.Store do
  use Ecto.Schema
  import Ecto.Changeset

  schema "stores" do
    field :name, :string
    field :slug, :string
    field :default_communication_prompt, :string

    has_many :user_stores, Recruitment.Stores.UserStore
    has_many :users, through: [:user_stores, :user]
    has_many :job_postings, Recruitment.Jobs.JobPosting

    timestamps(type: :utc_datetime)
  end

  @required_fields ~w(name slug)a
  @optional_fields ~w(default_communication_prompt)a

  def changeset(store, attrs) do
    store
    |> cast(attrs, @required_fields ++ @optional_fields)
    |> validate_required(@required_fields)
    |> validate_length(:name, max: 255)
    |> validate_format(:slug, ~r/^[a-z0-9-]+$/,
      message: "must contain only lowercase letters, numbers, and hyphens"
    )
    |> unique_constraint(:slug)
  end
end
