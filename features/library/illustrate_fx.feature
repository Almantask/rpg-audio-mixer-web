@iter13
Feature: Illustrate effects

  As a GM
  I want every effect to get a picture that fits its sound
  So that I can find it at a glance while I run the game.

  Scenario Outline: An imported effect gets the illustration its name calls for
    When I import "<file>" via Import FX
    Then the "<name>" FX card shows the "<subject>" illustration

    Examples:
      | file                | name              | subject        |
      | wolf_howl.mp3       | Wolf Howl         | wolf           |
      | crowd_cheer.mp3     | Crowd Cheer       | cheer          |
      | door_slam.mp3       | Door Slam         | door slam      |
      | footsteps_gravel.wav | Footsteps Gravel | steps on gravel |

  Scenario: An effect with an extra quality in its name shows it on the illustration
    When I import "ice_dragon_roar.mp3" via Import FX
    Then the "Ice Dragon Roar" FX card shows the "dragon" illustration with an "ice" accent

  Scenario: Two effects of the same kind get different illustrations
    When I import "sword_one.mp3" and "sword_two.mp3" via Import FX
    Then the "Sword One" and "Sword Two" FX cards show different "sword" illustrations

  Scenario: Renaming an effect to another kind of sound changes its illustration
    Given "Wolf Howl" is in the FX library
    And I am editing "Wolf Howl" inline on its FX card
    When I rename "Wolf Howl" to "Church Bell" and save inline edit
    Then the "Church Bell" FX card shows the "church bell" illustration

  Scenario: An effect keeps its illustration after a reload
    Given "Wolf Howl" is in the FX library
    When I reload the FX library
    Then the "Wolf Howl" FX card shows the "wolf" illustration
