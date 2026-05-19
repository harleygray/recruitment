defmodule Recruitment.Repo.Migrations.CreateStores do
  use Ecto.Migration

  def change do
    create table(:stores) do
      add :name, :string, null: false
      add :slug, :string, null: false
      add :default_communication_prompt, :text

      timestamps(type: :utc_datetime)
    end

    create unique_index(:stores, [:slug])
  end
end
