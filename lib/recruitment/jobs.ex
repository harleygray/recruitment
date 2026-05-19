defmodule Recruitment.Jobs do
  import Ecto.Query, warn: false

  alias Recruitment.Repo
  alias Recruitment.Accounts.Scope
  alias Recruitment.Jobs.{JobPosting, ScreeningQuestion, JobPostingScreeningQuestion}
  alias Recruitment.Stores.Store

  ## Job Postings

  @doc """
  Lists job postings for a store. Superusers may pass any store_id;
  store users only see postings for stores they belong to.
  """
  def list_job_postings(store_id) do
    Repo.all(
      from jp in JobPosting,
        where: jp.store_id == ^store_id,
        order_by: [desc: jp.inserted_at]
    )
  end

  @doc """
  Gets a single job posting. Raises if not found.
  """
  def get_job_posting!(id), do: Repo.get!(JobPosting, id)

  @doc """
  Creates a job posting for a store.
  """
  def create_job_posting(%Store{} = store, attrs) do
    %JobPosting{store_id: store.id}
    |> JobPosting.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a job posting.
  """
  def update_job_posting(%JobPosting{} = posting, attrs) do
    posting
    |> JobPosting.changeset(attrs)
    |> Repo.update()
  end

  ## Screening Questions

  @doc """
  Lists all active screening questions.
  """
  def list_screening_questions do
    Repo.all(
      from sq in ScreeningQuestion, where: sq.is_active == true, order_by: [asc: sq.question_text]
    )
  end

  @doc """
  Gets a single screening question. Raises if not found.
  """
  def get_screening_question!(id), do: Repo.get!(ScreeningQuestion, id)

  @doc """
  Creates a screening question. Requires a superuser scope.
  """
  def create_screening_question(%Scope{} = scope, attrs) do
    true = Scope.superuser?(scope)

    %ScreeningQuestion{created_by_id: scope.user.id}
    |> ScreeningQuestion.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a screening question. Requires a superuser scope.
  """
  def update_screening_question(%Scope{} = scope, %ScreeningQuestion{} = question, attrs) do
    true = Scope.superuser?(scope)

    question
    |> ScreeningQuestion.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  Deactivates a screening question (soft delete). Requires a superuser scope.
  """
  def deactivate_screening_question(%Scope{} = scope, %ScreeningQuestion{} = question) do
    true = Scope.superuser?(scope)

    question
    |> ScreeningQuestion.changeset(%{is_active: false})
    |> Repo.update()
  end

  ## Screening Question ↔ Job Posting linking

  @doc """
  Attaches a screening question to a job posting at the given display order.
  """
  def add_screening_question(
        %JobPosting{} = posting,
        %ScreeningQuestion{} = question,
        display_order \\ 0
      ) do
    %JobPostingScreeningQuestion{}
    |> JobPostingScreeningQuestion.changeset(%{
      job_posting_id: posting.id,
      screening_question_id: question.id,
      display_order: display_order
    })
    |> Repo.insert()
  end

  @doc """
  Removes a screening question from a job posting.
  """
  def remove_screening_question(%JobPosting{} = posting, %ScreeningQuestion{} = question) do
    Repo.delete_all(
      from jpsq in JobPostingScreeningQuestion,
        where: jpsq.job_posting_id == ^posting.id and jpsq.screening_question_id == ^question.id
    )
  end
end
