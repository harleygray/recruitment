defmodule Recruitment.Repo.Migrations.CreateJobPostings do
  use Ecto.Migration

  def change do
    create table(:job_postings) do
      add :title, :string, null: false
      add :description, :text
      add :employment_type, :string, null: false
      add :status, :string, null: false, default: "open"
      add :is_similar, :boolean, null: false, default: false
      add :communication_prompt, :text
      add :video_required, :boolean, null: false, default: false
      add :store_id, references(:stores, on_delete: :restrict), null: false

      timestamps(type: :utc_datetime)
    end

    create index(:job_postings, [:store_id])
    create index(:job_postings, [:store_id, :status])
  end
end
