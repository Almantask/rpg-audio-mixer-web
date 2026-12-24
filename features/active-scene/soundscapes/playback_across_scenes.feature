@iter14 @core
Feature: Playback when pausing, switching scenes and leaving a campaign

  As a GM
  I want sound to stop, carry on or fade exactly when I expect it to
  So that my table never hears audio I thought I had turned off.

  # Scope: starting and stopping one scene — see play_scene.feature.

  Background:
    Given "Session 1" of "Curse of Strahd" has these scenes:
      | scene  | soundscapes       | effect      |
      | Tavern | Weather, Interior | Door Creak  |
      | Forest | Birdsong, River   | Wolf Howl   |

  Rule: The last tap wins, however quickly the GM taps

    Scenario: Rapidly pausing and resuming a soundscape ends silent when the last tap is pause
      Given I opened "Tavern" from "Session 1"
      When I tap play and pause on "Weather" 6 times in quick succession
      Then the "Weather" soundscape is paused
      And the speakers are silent

    Scenario: Rapidly pausing and resuming a soundscape ends with one track when the last tap is play
      Given I opened "Tavern" from "Session 1"
      When I tap play and pause on "Weather" 6 times in quick succession
      And I tap play on "Weather"
      Then only 1 soundscape track comes out of the speakers

    Scenario: Rapidly playing and stopping the scene ends silent when the last tap is stop
      Given I opened "Tavern" from "Session 1"
      When I tap Play Scene and Stop Scene 6 times in quick succession
      Then every soundscape in the scene is idle
      And the speakers are silent

    Scenario: Playing a scene again straight after stopping it keeps it playing
      Given "Tavern" from "Session 1" is playing
      When I tap "Stop Scene" and "Play Scene" straight after each other
      Then "Weather" and "Interior" keep playing

    Scenario: Pausing silences a random track that is still fading in
      Given I opened "Tavern" from "Session 1"
      And the "Weather" soundscape is playing
      When I roll a random track on "Weather" and pause it straight away
      Then the "Weather" soundscape is paused
      And the speakers are silent

  Rule: Within a campaign, a scene keeps playing until another scene is played

    Scenario: Opening another scene keeps the previous scene playing
      Given "Tavern" from "Session 1" is playing
      When I switch to "Forest" within the campaign
      Then "Weather" and "Interior" keep playing
      And every soundscape in the scene is idle

    Scenario: Playing the new scene replaces the previous scene
      Given "Tavern" from "Session 1" is playing
      And I switched to "Forest" within the campaign
      When I tap "Play Scene"
      Then "Birdsong" and "River" keep playing
      And the "Tavern" soundscapes have faded out

    Scenario: Playing one soundscape of the new scene replaces the previous scene
      Given "Tavern" from "Session 1" is playing
      And I switched to "Forest" within the campaign
      When I tap play on "Birdsong"
      Then only 1 soundscape track comes out of the speakers
      And the "Tavern" soundscapes have faded out

    Scenario: Rolling a random track in the new scene replaces the previous scene
      Given "Tavern" from "Session 1" is playing
      And I switched to "Forest" within the campaign
      When I roll a random track on "Birdsong"
      Then only 1 soundscape track comes out of the speakers
      And the "Tavern" soundscapes have faded out

    Scenario: Playing an effect from another scene keeps the previous soundscapes playing
      Given "Tavern" from "Session 1" is playing
      And I switched to "Forest" within the campaign
      When I play the "Wolf Howl" effect
      Then "Wolf Howl" is heard
      And "Weather" and "Interior" keep playing

    Scenario: Returning to the scene that is still playing gives back its controls
      Given "Tavern" from "Session 1" is playing
      And I switched to "Forest" within the campaign
      When I switch to "Tavern" within the campaign
      And I tap "Stop Scene"
      Then every soundscape in the scene is idle
      And the speakers are silent

  Rule: Leaving the campaign fades out everything that plays

    Scenario Outline: Opening <menu> fades out the scene
      Given "Tavern" from "Session 1" is playing
      When I open <menu> from the sidebar
      Then the sound fades out instead of cutting off
      And the speakers are silent

      Examples:
        | menu      |
        | Home      |
        | Campaigns |
        | Scenes    |
        | Library   |
        | Credits   |
        | Trash     |

    Scenario: Leaving while a scene is still loading keeps it silent
      Given I opened "Tavern" from "Session 1"
      When I tap "Play Scene" and open Home straight away
      Then the speakers are silent

    Scenario: Leaving a scene opened outside a campaign fades it out
      Given "Tavern" is playing, opened from the Scenes menu
      When I open Scenes from the sidebar
      Then the sound fades out instead of cutting off
      And the speakers are silent

    Scenario: Coming back to a scene after leaving the campaign does not restart it
      Given "Tavern" from "Session 1" is playing
      When I open Home from the sidebar
      And I go back to "Tavern"
      Then every soundscape in the scene is idle
      And the speakers are silent
