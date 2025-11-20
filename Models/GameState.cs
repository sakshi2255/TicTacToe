namespace TicTacToeNet8_v2.Models;

public class GameState
{
    public string[] Board { get; set; } = new string[9]; // "X","O" or ""
    public string CurrentPlayer { get; set; } = "X";
    public bool GameOver { get; set; } = false;
    public string Result { get; set; } = string.Empty;

    // UI fields
    public string Mode { get; set; } = "human"; // "human" or "ai"
    public string Player1 { get; set; } = "Player 1";
    public string Player2 { get; set; } = "Player 2";
}
