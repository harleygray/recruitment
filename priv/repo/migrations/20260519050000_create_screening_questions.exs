defmodule Recruitment.Repo.Migrations.CreateScreeningQuestions do
  use Ecto.Migration

  def change do
    create table(:screening_questions) do
      add :question_text, :string, null: false
      add :question_type, :string, null: false
      add :is_active, :boolean, null: false, default: true
      add :created_by_id, references(:users, on_delete: :nilify_all)

      timestamps(type: :utc_datetime)
    end

    create index(:screening_questions, [:is_active])
    create index(:screening_questions, [:created_by_id])
  end
end
