defmodule Recruitment.Repo.Migrations.SeedSuperusers do
  use Ecto.Migration

  def up do
    now = DateTime.utc_now(:second)

    superusers = [
      {"harley.gray.96@gmail.com", Bcrypt.hash_pwd_salt("LaunchAssembly2026")},
      {"simon@launchassembly.com.au", Bcrypt.hash_pwd_salt("LaunchAssembly2026")}
    ]

    for {email, hashed_password} <- superusers do
      Recruitment.Repo.insert_all(
        "users",
        [
          %{
            email: email,
            hashed_password: hashed_password,
            superuser: true,
            subscription_active: false,
            confirmed_at: now,
            inserted_at: now,
            updated_at: now
          }
        ], on_conflict: :nothing, conflict_target: :email)
    end
  end

  def down do
    import Ecto.Query

    Recruitment.Repo.delete_all(
      from(u in "users",
        where: u.email in ["harley.gray.96@gmail.com", "simon@launchassembly.com.au"]
      )
    )
  end
end
