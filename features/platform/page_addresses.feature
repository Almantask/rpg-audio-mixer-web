@iter14 @core
Feature: Page addresses

  As a GM
  I want every screen to have its own address
  So that I can refresh, bookmark or share a screen without losing my place.

  # ":campaign", ":session", ":scene" and ":category" stand for the ones set up in the Background.

  Background:
    Given "Session 1" of "Curse of Strahd" has these scenes:
      | scene  | soundscapes       | effect     |
      | Tavern | Weather, Interior | Door Creak |

  Scenario Outline: Refreshing <address> stays on that screen
    Given I went to <address>
    When I refresh the page
    Then the "<screen>" is open
    And the address is <address>

    Examples:
      | address                                                        | screen                   |
      | /                                                              | Home screen              |
      | /campaigns                                                     | Active Campaigns screen  |
      | /campaigns/:campaign/sessions                                  | Campaign Sessions screen |
      | /campaigns/:campaign/sessions/:session/scenes                  | Session Scenes screen    |
      | /campaigns/:campaign/sessions/:session/scenes/:scene/active    | Active Scene screen      |
      | /scenes                                                        | Scenes screen            |
      | /scenes/:scene/active                                          | Active Scene screen      |
      | /library                                                       | Library screen           |
      | /library/soundscapes/:category/compose                         | Category Composer screen |
      | /credits                                                       | Credits screen           |
      | /credits/attributions                                          | Attributions screen      |
      | /trash                                                         | Trash screen             |

  Scenario: A scene opened from a session has an address inside its campaign
    When I open "Tavern" from "Session 1"
    Then the address is /campaigns/:campaign/sessions/:session/scenes/:scene/active

  Scenario: Refreshing another tab keeps a scene inside its campaign
    Given I opened "Tavern" from "Session 1"
    When I switch to the Soundboard tab and refresh the page
    Then the "Campaigns" sidebar item appears highlighted in gold
    And the Soundboard tab is still open

  Scenario Outline: The shortened address <shortened> opens the nearest screen
    When I go to <shortened>
    Then the address is <address>

    Examples:
      | shortened                                            | address                                                     |
      | /campaign                                            | /campaigns                                                  |
      | /campaigns/:campaign                                 | /campaigns/:campaign/sessions                               |
      | /campaigns/:campaign/sessions/:session               | /campaigns/:campaign/sessions/:session/scenes               |
      | /campaigns/:campaign/sessions/:session/scenes/:scene | /campaigns/:campaign/sessions/:session/scenes/:scene/active |
      | /scenes/:scene                                       | /scenes/:scene/active                                       |
      | /library/soundscapes                                 | /library?tab=soundscapes                                    |
