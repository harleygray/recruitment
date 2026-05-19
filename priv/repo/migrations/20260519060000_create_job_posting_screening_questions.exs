defmodule Recruitment.Repo.Migrations.CreateJobPostingScreeningQuestions do
  use Ecto.Migration

  def change do
    create table(:job_posting_screening_questions) do
      add :display_order, :integer, null: false, default: 0
      add :job_posting_id, references(:job_postings, on_delete: :delete_all), null: false

      add :screening_question_id, references(:screening_questions, on_delete: :restrict),
        null: false
    end

    create unique_index(:job_posting_screening_questions, [
             :job_posting_id,
             :screening_question_id
           ])

    create index(:job_posting_screening_questions, [:job_posting_id])
    create index(:job_posting_screening_questions, [:screening_question_id])
  end
end
