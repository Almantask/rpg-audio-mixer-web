@iter13
Feature: Illustrate soundscapes

  As a GM
  I want every soundscape to get a scene that fits its place or mood
  So that I can recognise it at a glance.

  Scenario Outline: A new soundscape gets the scene its name calls for
    Given I am on the Soundscapes tab in the Library
    When I create a soundscape category named "<name>" via Add Soundscape
    Then the Soundscape Category Composer shows the "<place>" scene

    Examples:
      | name            | place         |
      | Haunted Mansion | haunted house |
      | Pirate Ship     | ship deck     |
      | Desert Caravan  | caravan       |

  Scenario: A soundscape with weather in its name shows it in the scene
    Given I am on the Soundscapes tab in the Library
    When I create a soundscape category named "Snowy Forest" via Add Soundscape
    Then the Soundscape Category Composer shows the "forest" scene with "snow"

  Scenario: A soundscape with an unfamiliar name still gets a scene
    Given I am on the Soundscapes tab in the Library
    When I create a soundscape category named "Zyxquor" via Add Soundscape
    Then the Soundscape Category Composer shows the "unwritten" scene
