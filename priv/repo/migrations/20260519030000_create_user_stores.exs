defmodule Recruitment.Repo.Migrations.CreateUserStores do
  use Ecto.Migration

  def change do
    create table(:user_stores) do
      add :role, :string, null: false, default: "manager"
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :store_id, references(:stores, on_delete: :delete_all), null: false

      timestamps(type: :utc_datetime)
    end

    create unique_index(:user_stores, [:user_id, :store_id])
    create index(:user_stores, [:store_id])
  end
end
