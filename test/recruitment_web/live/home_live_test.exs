defmodule RecruitmentWeb.HomeLiveTest do
  use RecruitmentWeb.ConnCase
  import Phoenix.LiveViewTest

  test "GET /", %{conn: conn} do
    {:ok, _view, html} = live(conn, ~p"/")
    assert html =~ "recruitment"
  end
end
