defmodule Recruitment.Repo.Migrations.AddSuperuserAndSubscriptionToUsers do
  use Ecto.Migration

  def change do
    alter table(:users) do
      add :superuser, :boolean, default: false, null: false
      add :subscription_active, :boolean, default: false, null: false
    end
  end
end
