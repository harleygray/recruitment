defmodule Recruitment.Jobs.JobPostingScreeningQuestion do
  use Ecto.Schema
  import Ecto.Changeset

  schema "job_posting_screening_questions" do
    field :display_order, :integer, default: 0

    belongs_to :job_posting, Recruitment.Jobs.JobPosting
    belongs_to :screening_question, Recruitment.Jobs.ScreeningQuestion
  end

  @required_fields ~w(job_posting_id screening_question_id)a
  @optional_fields ~w(display_order)a

  def changeset(jpsq, attrs) do
    jpsq
    |> cast(attrs, @required_fields ++ @optional_fields)
    |> validate_required(@required_fields)
    |> validate_number(:display_order, greater_than_or_equal_to: 0)
    |> unique_constraint([:job_posting_id, :screening_question_id])
    |> assoc_constraint(:job_posting)
    |> assoc_constraint(:screening_question)
  end
end
