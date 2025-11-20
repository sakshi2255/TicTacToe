using Microsoft.AspNetCore.Mvc;
using TicTacToeNet8_v2.Models;
using System.Web;

namespace TicTacToeNet8_v2.Controllers;

public class HomeController : Controller
{
    public IActionResult Setup()
    {
        return View();
    }

    [HttpGet]
    public IActionResult Index(string mode = "human", string p1 = "Player 1", string p2 = "Player 2")
    {
        var model = new GameState
        {
            Mode = mode ?? "human",
            Player1 = string.IsNullOrWhiteSpace(p1) ? "Player 1" : p1,
            Player2 = string.IsNullOrWhiteSpace(p2) ? (mode == "ai" ? "Computer" : "Player 2") : p2
        };
        return View(model);
    }

    [HttpGet]
    public IActionResult Error() => View();
}
