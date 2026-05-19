defmodule Recruitment.Jobs.ScreeningQuestion do
  use Ecto.Schema
  import Ecto.Changeset

  schema "screening_questions" do
    field :question_text, :string
    field :question_type, Ecto.Enum, values: [:yes_no, :short_answer]
    field :is_active, :boolean, default: true

    belongs_to :created_by, Recruitment.Accounts.User

    has_many :job_posting_screening_questions,
             Recruitment.Jobs.JobPostingScreeningQuestion

    timestamps(type: :utc_datetime)
  end

  @required_fields ~w(question_text question_type)a
  @optional_fields ~w(is_active created_by_id)a

  def changeset(screening_question, attrs) do
    screening_question
    |> cast(attrs, @required_fields ++ @optional_fields)
    |> validate_required(@required_fields)
    |> validate_length(:question_text, max: 500)
  end
end
