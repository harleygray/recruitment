defmodule RecruitmentWeb.UserSessionHTML do
  use RecruitmentWeb, :html

  embed_templates "user_session_html/*"

  defp local_mail_adapter? do
    Application.get_env(:recruitment, Recruitment.Mailer)[:adapter] == Swoosh.Adapters.Local
  end
end
