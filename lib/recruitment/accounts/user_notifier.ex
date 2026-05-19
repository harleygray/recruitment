defmodule Recruitment.Accounts.UserNotifier do
  require Logger

  alias Recruitment.Accounts.User

  # Tokens are delivered via the superuser admin view rather than email.
  # Each function logs the URL at :info level for dev convenience and
  # returns {:ok, %{url: url}} so callers get the link if they need it.

  def deliver_login_instructions(%User{confirmed_at: nil} = user, url) do
    Logger.info("[UserNotifier] Confirmation URL for #{user.email}: #{url}")
    {:ok, %{url: url}}
  end

  def deliver_login_instructions(user, url) do
    Logger.info("[UserNotifier] Magic link for #{user.email}: #{url}")
    {:ok, %{url: url}}
  end

  def deliver_update_email_instructions(user, url) do
    Logger.info("[UserNotifier] Email update URL for #{user.email}: #{url}")
    {:ok, %{url: url}}
  end
end
