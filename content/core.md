+++
title = "Open-Source Core Platform"
short = "Core"
kind = "Open"
layout = "product"
weight = 6
step = "Platform"
tagline = "What every railway simulation needs, as an open-source core."
description = "The Rails Reloaded core is an open-source C++ GDExtension for Godot Engine: vehicles, cabs, tracks, traction, signalling, sceneries, scenarios and Lua scripts, extended by plugins."
screen = "core"
caption = "Modules of the core"
repo = "core_repo"
[[highlights]]
  title = "Weather Simulation"
  text = "The simulation keeps the weather and the season of its date: clear, cloudy, rain or snow. Rain, snow and sleet fall, snow lies and melts, the ground wets and dries, puddles form and the wind gusts."
  home = true
[[highlights]]
  title = "Scenery Streaming"
  text = "Sceneries load around the camera up to the draw distance. Streaming is planned on the main thread and loaded by a worker, so the simulation does not stall."
  home = true
[[highlights]]
  title = "Servers"
  text = "Servers for vehicles, cabs, the player and cameras; tracks, traction and signalling; sceneries and scenarios."
[[highlights]]
  title = "Lua Scripting"
  text = "Sceneries and scenarios are scripted in Lua."
[[highlights]]
  title = "Plugins"
  text = "Everything specific to one simulation — its vehicles and physics, file formats, sceneries, cabs and rendering — is a plugin compiled into the same library."
[[highlights]]
  title = "GDExtension"
  text = "A C++ GDExtension with a GDScript addon for Godot Engine. The API reference is shown in the Godot editor's help."
[[highlights]]
  title = "Multiplatform"
  text = "The core and its plugins build for 64-bit Windows and Linux from one source."
[[highlights]]
  title = "Tested"
  text = "A test harness and a test project come with the core."
+++

The core is the shared base of the simulator and both editors. A game is built from the core and
the plugins it needs, so the same platform can carry different simulations.

The core is developed in the open on GitHub.
